import React from 'react';
import ComingSoon from '@/components/admin/ComingSoon';
import { Cake } from 'lucide-react';

const AdminCakesPage = () => {
  return (
    <ComingSoon
      icon={Cake}
      title="إدارة الكيكات"
      description="إضافة، تعديل، وحذف الكيكات مع رفع الصور والفيديو. سيتم تطويرها في المرحلة التالية."
    />
  );
};

export default AdminCakesPage;
