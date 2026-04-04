import { Html, Head, Body, Container, Text, Section } from '@react-email/components'
import * as React from 'react'

interface OrderConfirmationProps {
  orderNumber: string
  total: number
}

export const OrderConfirmationEmail = ({ orderNumber, total }: OrderConfirmationProps) => (
  <Html>
    <Head />
    <Body style={{ fontFamily: 'sans-serif', backgroundColor: '#f6f9fc' }}>
      <Container style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '5px' }}>
        <Text style={{ fontSize: '24px', fontWeight: 'bold' }}>Xác nhận đơn hàng</Text>
        <Text>Cảm ơn bạn đã mua sắm. Đơn hàng của bạn đã được ghi nhận.</Text>
        <Section style={{ padding: '20px', backgroundColor: '#f4f4f4', borderRadius: '4px' }}>
          <Text><strong>Mã đơn hàng:</strong> {orderNumber}</Text>
          <Text><strong>Tổng tiền:</strong> {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}</Text>
        </Section>
        <Text style={{ marginTop: '20px' }}>Chúng tôi sẽ sớm giao hàng đến bạn!</Text>
      </Container>
    </Body>
  </Html>
)