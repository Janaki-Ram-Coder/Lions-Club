import { Member } from '../../types';

export const downloadMemberVCard = (member: Member, clubName = 'Lions Club of Rayagada') => {
  const vCardContent = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${member.name}`,
    `N:${member.name.replace('Lion ', '')};;;;`,
    `ORG:${clubName};District 322C4`,
    `TITLE:${member.designation}`,
    member.phone ? `TEL;TYPE=CELL,VOICE:${member.phone}` : '',
    member.email ? `EMAIL;TYPE=WORK,INTERNET:${member.email}` : '',
    member.address ? `ADR;TYPE=WORK:;;${member.address};;;;` : '',
    member.about ? `NOTE:${member.about}` : '',
    `URL:https://lions322c4.org/clubs/rayagada/members/${member.slug}`,
    'END:VCARD',
  ]
    .filter(Boolean)
    .join('\r\n');

  const blob = new Blob([vCardContent], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${member.slug}-vcard.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
