import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import BookingForm from '@/components/BookingForm';
import { useBooking } from '@/hooks/use-booking';

const BookingDialog = () => {
  const { open, closeBooking, format, setFormat } = useBooking();

  return (
    <Dialog open={open} onOpenChange={(v) => (v ? null : closeBooking())}>
      <DialogContent className="max-h-[92vh] overflow-y-auto border-border bg-card sm:max-w-[560px]">
        <DialogHeader>
          <DialogTitle className="font-head text-[1.5rem] font-light tracking-[-0.02em]">
            Заявка на праздник
          </DialogTitle>
          <DialogDescription className="text-[0.82rem] text-muted-foreground">
            Оставьте контакты — подберём формат, зал и меню под вашу компанию.
          </DialogDescription>
        </DialogHeader>
        <BookingForm format={format} onFormatChange={setFormat} compact />
      </DialogContent>
    </Dialog>
  );
};

export default BookingDialog;
