import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FacebookLogo, WhatsappLogo } from '../../../icons/phosphorShim';
import { Dot, Row, Rows, Sheet } from '../../../components/ui2';

// „დაგვიკავშირდი“ (redesign stage 2): the school's Facebook page and WhatsApp, which the old look showed at the bottom of every
// page (components/layout/Footer.tsx — the same two addresses; that file stays as it is while the old look lives).

export const CONTACT = {
  facebook: 'https://www.facebook.com/passangermgzavrebi',
  whatsapp: 'https://wa.me/995591944792',
} as const;

/** a link that leaves the app: this mark at its end in place of the chevron */
export const OutMark: React.FC = () => <ExternalLink aria-hidden="true" className="size-[18px] shrink-0 text-mut" strokeWidth={2} />;

// the brands' own marks (the footer's drawings), in the row's colour
const FacebookMark: React.FC = () => <FacebookLogo aria-hidden />;
const WhatsAppMark: React.FC = () => <WhatsappLogo aria-hidden />;

/** The window of „დაგვიკავშირდი“: two rows that open the page and the chat in a new tab. */
export const ContactSheet: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => (
  <Sheet open={open} onClose={onClose} title="დაგვიკავშირდი">
    <Rows>
      <Row lead={<Dot icon={<FacebookMark />} />} title="Facebook" sub="ჩვენი გვერდი" right={<OutMark />}
        href={CONTACT.facebook} target="_blank" />
      <Row lead={<Dot icon={<WhatsAppMark />} />} title="WhatsApp" sub="მოგვწერე" right={<OutMark />}
        href={CONTACT.whatsapp} target="_blank" />
    </Rows>
  </Sheet>
);
