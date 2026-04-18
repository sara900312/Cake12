import React from 'react';
import ComingSoon from '@/components/admin/ComingSoon';
import { ShoppingCart } from 'lucide-react';

const AdminReservationsPage = () => {
  return (
    <ComingSoon
      icon={ShoppingCart}
      title="إدارة الحجوزات"
      description="عرض وإدارة جميع حجوزات الكيك، وتغيير حالاتها، وإضافة ملاحظات."
    />
  );
};

export default AdminReservationsPage;
