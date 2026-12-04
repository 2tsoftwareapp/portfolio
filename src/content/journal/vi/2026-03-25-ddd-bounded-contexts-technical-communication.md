---
title: "Bounded Context trong DDD, Context Mapping và nghệ thuật truyền đạt kỹ thuật"
date: 2026-03-25
type: "day"
summary: "Ngày 9: Bounded Context giải thích được thứ hỗn loạn mà trước đây mình vẫn gọi là 'codebase lớn'. Và cuối cùng mình cũng có một khung để giải thích quyết định kiến trúc mà không làm người không chuyên lạc trôi trong 30 giây đầu."
tags: ["DDD", "Bounded Contexts", "Context Mapping", "Architecture", "TypeScript", "Technical Communication", "Leadership", "Soft Skills"]
---

Hôm nay nối được hai thứ mình vẫn coi là hai thế giới riêng biệt: tư duy kỹ thuật sâu, và khả năng truyền đạt nó cho người không viết code.

## Ngày Architect 9 — DDD: Bounded Context & Context Mapping

### Từ Aggregate tới Bounded Context — bước tiếp theo tự nhiên

Hôm qua (Ngày 8) mình làm việc với Aggregate — cụm object tự bảo vệ invariant của nó và luôn nhất quán bên trong. Mình cứ vấp phải câu hỏi: *"Nhất quán theo ai?"*

Đó chính là kẽ hở mà Bounded Context bước vào.

Aggregate áp đặt luật *bên trong* nó. Bounded Context định nghĩa *model nào* mà các luật đó thuộc về. Cùng một entity, nghĩa khác hẳn tùy vị trí. `Customer` trong context Sales là pipeline khách tiềm năng với các giai đoạn chuyển đổi. `Customer` trong context Shipping là địa chỉ giao hàng kèm lịch sử đơn. Cùng một từ, model hoàn toàn khác, team khác, schema khác. Đó là khoảnh khắc "à ra vậy" của mình.

Trước hôm nay mình sẽ dựng một model `Customer` khổng lồ và nhồi mọi thứ vào. Rồi thắc mắc tại sao đổi flow Sales lại vỡ cả Shipping. **Bounded Context nói: đừng đấu tranh nữa. Chúng *vốn dĩ* phải tách riêng.**

### Context Mapping — các context nói chuyện với nhau thế nào

Đây là phần ứng dụng thực tế. Khi đã chấp nhận context là tách riêng, bạn cần pattern để tích hợp chúng. Hôm nay mình đi qua cả bảy:

- **Partnership** — hai team cùng tiến hóa, phối hợp chặt. Lý thuyết đẹp, thực tế rủi ro nếu team lệch hướng.
- **Shared Kernel** — chia sẻ một model chung nhỏ mà cả hai context cùng duy trì. Chỉ khả thi với kỷ luật và bề mặt nhỏ.
- **Customer/Supplier** — context thượng nguồn (Supplier) phát hành, context hạ nguồn (Customer) tiêu thụ. Team hạ nguồn phải đàm phán với thượng nguồn khi cần thay đổi. Pattern kinh điển BE → FE.
- **Conformist** — hạ nguồn chấp nhận nguyên model thượng nguồn, không đàm phán. Hợp khi thượng nguồn lớn và bạn không có tiếng nói (API bên thứ ba, hệ thống legacy).
- **Anti-Corruption Layer (ACL)** — hạ nguồn dịch model thượng nguồn sang ngôn ngữ của mình. Pattern mình vẫn hay dùng mà mãi tới hôm nay mới biết tên.
- **Open Host Service** — thượng nguồn định nghĩa protocol sạch, ổn định cho nhiều hạ nguồn dùng. Nghĩ đến API công khai có versioning.
- **Published Language** — định dạng trao đổi có tài liệu đầy đủ (JSON schema, Protobuf, OpenAPI). Thường đi cặp Open Host Service.

### Ví dụ thật bằng TypeScript

Đây là cách mình áp ACL vào project thật. Giả sử tích hợp cổng thanh toán (Stripe) vào Order context. Model của Stripe sẽ tràn vào khắp nơi nếu không chặn:

```typescript
// Không có ACL — Stripe rò rỉ vào domain
const order = await createOrder({ stripePaymentIntentId: '...' });

// Có ACL — dịch ngay ở biên
class PaymentGatewayAdapter {
  async confirmPayment(orderId: string): Promise<PaymentResult> {
    const intent = await stripe.paymentIntents.confirm(externalId);
    // Dịch model của Stripe sang PaymentResult CỦA MÌNH
    return {
      status: intent.status === 'succeeded' ? 'completed' : 'failed',
      transactionRef: intent.id,
      paidAt: new Date(intent.created * 1000),
    };
  }
}
```

Domain không bao giờ biết mình đang nói chuyện với Stripe. Mai đổi nhà cung cấp thanh toán, chỉ adapter thay đổi, phần còn lại nguyên vẹn. ACL trả lãi ở chỗ đó.

---

## Ngày Leader 9 — Technical Communication

### Công thức ba câu cho quyết định kiến trúc

Hôm nay học một công thức đơn giản để giải thích quyết định kỹ thuật cho stakeholder không chuyên:

1. **Context** — tình trạng hiện tại là gì?
2. **Decision** — ta quyết định gì?
3. **Impact** — thay đổi gì cho business? Rủi ro nếu *không* làm?

Áp vào chủ đề hôm nay: "Codebase đang coi mọi dữ liệu khách hàng là một hệ thống. Khi Sales thay đổi, nó vô tình làm vỡ cách Shipping hiển thị địa chỉ khách. Ta sẽ tách chúng thành module độc lập — tính năng mới của Sales sẽ không còn nguy cơ phá flow giao hàng, và hai team ship nhanh hơn mà không giẫm chân nhau."

Đó là một quyết định kiến trúc trong 3 câu. Không cần diagram.

### Khi nào dùng diagram, khi nào text là đủ

**Dùng diagram khi:** có quan hệ không gian hoặc luồng chạy thật sự khó tả bằng lời — data flow, ranh giới hệ thống, state transition. Nếu nói mà phải kèm "rồi nó chạy qua *đây*" — hãy vẽ.

**Text là đủ khi:** bạn giải thích một quyết định, tradeoff, hoặc timeline. Diagram chỉ thêm nhiễu. Một đoạn văn cấu trúc tốt truyền đạt phân cấp rõ hơn hộp và mũi tên.

Sai lầm hay gặp (và mình từng mắc): với tới diagram như một *thay thế* cho tư duy rõ ràng thay vì một *bổ sung*. Không giải thích được bằng một câu thì diagram cũng không cứu nổi.

### Sai lầm lớn nhất khi dev trình bày

Bỏ qua phần "thì sao". Mình trình bày thay đổi kỹ thuật rồi dừng. Không nối nó với thứ người nghe thật sự quan tâm: độ tin cậy, tốc độ ship, chi phí, rủi ro. Mọi quyết định kiến trúc đều có hệ quả business — việc của mình là nói ra, đừng mong người ta tự suy ra.

---

## Nối hai phần lại

Bounded Context dạy mình rằng người khác nhau trong cùng tổ chức dùng cùng một từ cho những nghĩa khác nhau — đó không phải bug, đó là hiện thực. Technical Communication là cùng nhận thức đó nhưng áp cho con người thay vì code: mental model của bạn về hệ thống và của stakeholder nằm ở *context khác nhau*. Việc của bạn không phải ép họ vào context của bạn. Là xây một ACL — lớp dịch — giữa thế giới kỹ thuật và thế giới business của họ.

Một kiến trúc sư nghĩ được bằng Bounded Context nhưng không giao tiếp vượt qua ranh giới context thì mới xong một nửa.

Ngày mai: **Domain Events & Event Sourcing** bên Architect, và **Stakeholder Management** bên Leader. Bắt đầu thấy hai track sẽ hội tụ theo cách thú vị.

---
*"Quyết định kiến trúc tốt nhất là quyết định mà cả team — chuyên môn lẫn không chuyên — đều hiểu đủ để bảo vệ nó."*
