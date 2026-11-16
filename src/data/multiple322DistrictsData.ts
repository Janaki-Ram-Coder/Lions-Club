export interface DistrictAreaInfo {
  id: string;
  name: string;
  code: string;
  states: string[];
  isHostDistrict?: boolean;
  shortSummary: string;
  fullAreasCovered: string;
  keyCities?: string[];
}

export const MULTIPLE_322_DISTRICTS: DistrictAreaInfo[] = [
  {
    id: 'district-322-a',
    name: 'District 322 A',
    code: '322 A',
    states: ['Jharkhand', 'Bihar'],
    shortSummary: 'Bokaro, Chatra, Deoghar, Dhanbad, Dumka, Ranchi, Singhbhum in Jharkhand and Aurangabad, Gaya, Rohtas in Bihar.',
    fullAreasCovered:
      'Bokaro, Chatra, Deoghar, Dhanbad, Dumka, Garhwa, Giridih, Gumla, Hazaribagh, Jamtara, Kodarma, Latehar, Lohardaga, Palamu, Ranchi, Saraikela Kharsawan, Simdega, Singhbhum East and Singhbhum West in the State of Jharkhand and the Revenue Districts of Aurangabad, Bhabhua, Gaya, Jehanabad, Nawadah and Rohtas in the State of Bihar in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Ranchi', 'Dhanbad', 'Bokaro', 'Jamshedpur', 'Gaya', 'Deoghar'],
  },
  {
    id: 'district-322-b1',
    name: 'District 322 B1',
    code: '322 B1',
    states: ['West Bengal'],
    shortSummary: 'Part of Metropolitan City of Calcutta, South & North 24 Parganas, Howrah south of station, and Nadia.',
    fullAreasCovered:
      'Part of Metropolitan City of Calcutta butted and bounded in the North by AJC Bose Road, Circus Avenue, New Park Street & Park Circus connector merging with EM Bypass, in the South by 24 Parganas, in the East by North 24 Parganas and in the West by River Hooghly, Part of Revenue District Howrah lying South of Howrah Station, and Revenue District of Nadia in the State of West Bengal in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Calcutta (South/Central)', 'Howrah South', 'Nadia', 'Kalyani'],
  },
  {
    id: 'district-322-b2',
    name: 'District 322 B2',
    code: '322 B2',
    states: ['West Bengal'],
    shortSummary: 'Part of Metropolitan City of Calcutta, North 24 Parganas, Howrah north of station, and Murshidabad.',
    fullAreasCovered:
      'Part of Metropolitan City of Calcutta butted and bounded in the North by North 24 Parganas, in the South by AJC Bose Road, Circus Avenue, New Park Street and Park Circus connector merging with EM Bypass, in the East by North 24 Parganas and in the West by River Hooghly, Part of Revenue District of Howrah lying North of Howrah Station, and Revenue Districts of North 24 Parganas and Murshidabad in the State of West Bengal in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Calcutta (North)', 'Howrah North', 'Barasat', 'Murshidabad', 'Berhampore'],
  },
  {
    id: 'district-322-c1',
    name: 'District 322 C1',
    code: '322 C1',
    states: ['West Bengal'],
    shortSummary: 'Revenue Districts of East Midnapore, West Midnapore, Hooghly and South 24 Parganas in West Bengal.',
    fullAreasCovered:
      'Revenue Districts of East Midnapore, West Midnapore, Hooghly and South 24 Parganas in the State of West Bengal in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Midnapore', 'Kharagpur', 'Haldia', 'Hooghly', 'Chinsurah'],
  },
  {
    id: 'district-322-c2',
    name: 'District 322 C2',
    code: '322 C2',
    states: ['Odisha'],
    shortSummary: 'Revenue Districts of Bolangir, Bargarh, Deogarh, Jharsuguda, Kalahandi, Keonjhar, Sambalpur, Subarnapur, Sundargarh.',
    fullAreasCovered:
      'Revenue Districts of Bolangir, Bargarh, Deogarh, Jharsuguda, Kalahandi, Keonjhar, Sambalpur, Subarnapur, Sundargarh in the State of Odisha in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Sambalpur', 'Rourkela', 'Jharsuguda', 'Bolangir', 'Bargarh'],
  },
  {
    id: 'district-322-c3',
    name: 'District 322 C3',
    code: '322 C3',
    states: ['West Bengal'],
    shortSummary: 'Revenue Districts of Burdwan, Bankura, Birbhum and Purulia in the State of West Bengal.',
    fullAreasCovered:
      'Revenue Districts of Burdwan, Bankura, Birbhum and Purulia in the State of West Bengal in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Burdwan', 'Durgapur', 'Asansol', 'Bankura', 'Purulia', 'Bolpur'],
  },
  {
    id: 'district-322-c4',
    name: 'District 322 C4',
    code: '322 C4',
    states: ['Odisha'],
    isHostDistrict: true,
    shortSummary: 'Revenue districts of Khordha, Puri, Nayagarh, Kandhamal, Ganjam, Gajapati, Rayagada, Koraput, Nabarangpur, Malkangiri.',
    fullAreasCovered:
      'Revenue districts of Khordha, Puri, Nayagarh, Kandhamal, Ganjam, Gajapati, Rayagada, Koraput, Nabarangpur, Malkangiri in the State of Odisha in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Bhubaneswar', 'Puri', 'Berhampur', 'Rayagada', 'Koraput', 'Jeypore'],
  },
  {
    id: 'district-322-c5',
    name: 'District 322 C5',
    code: '322 C5',
    states: ['Odisha'],
    shortSummary: 'Revenue districts of Angul, Baleswar, Boudh, Bhadrak, Cuttack, Dhenkanal, Jagatsinghpur, Jajpur, Kendrapada, Mayurbhanj.',
    fullAreasCovered:
      'Revenue districts of Angul, Baleswar, Boudh, Bhadrak, Cuttack, Dhenkanal, Jagatsinghpur, Jajpur, Kendrapada, Mayurbhanj in the State of Odisha in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Cuttack', 'Balasore', 'Bhadrak', 'Angul', 'Baripada', 'Dhenkanal'],
  },
  {
    id: 'district-322-d',
    name: 'District 322 D',
    code: '322 D',
    states: ['North East', 'Assam', 'Mizoram', 'Tripura', 'Nagaland', 'Arunachal Pradesh', 'Meghalaya', 'Manipur'],
    shortSummary: 'State of Mizoram, Tripura, Assam, Nagaland, Arunachal Pradesh, Meghalaya and Manipur in India.',
    fullAreasCovered:
      'State of Mizoram, Tripura, Assam, Nagaland, Arunachal Pradesh, Meghalaya and Manipur in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Guwahati', 'Agartala', 'Shillong', 'Aizawl', 'Dimapur', 'Imphal', 'Itanagar'],
  },
  {
    id: 'district-322-e',
    name: 'District 322 E',
    code: '322 E',
    states: ['Bihar'],
    shortSummary: 'Revenue Districts of Araria, Banka, Begusarai, Bhagalpur, Bhojpur, Buxar, Darbhanga, Patna, Muzaffarpur in Bihar.',
    fullAreasCovered:
      'Revenue Districts of Araria, Banka, Begusarai, Bhagalpur, Bhojpur, Buxar, East Champaran, Darbhanga, Gopalganj, Jamui, Katihar, Khagaria, Kishanganj, Lakhisarai, Madhepura, Madhubani, Munger, Muzaffarpur, Nalanda, Patna, Purnea, Saharsa, Samastipur, Saran, Sheikhpura, Shivhar, Sitamarhi, Siwan, Supaul and Vaishali in the State of Bihar in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Patna', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Purnea', 'Begusarai'],
  },
  {
    id: 'district-322-f',
    name: 'District 322 F',
    code: '322 F',
    states: ['West Bengal', 'Sikkim', 'Bhutan'],
    shortSummary: 'States of Sikkim, Cooch-Behar, Alipurduar, Part of Darjeeling, Jalpaiguri in West Bengal and the country of Bhutan.',
    fullAreasCovered:
      'States of Sikkim, Revenue Districts of Cooch-Behar, Alipurduar, Part of Darjeeling, Jalpaiguri in the State of West Bengal in India and the country of Bhutan and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Siliguri', 'Gangtok', 'Jalpaiguri', 'Cooch Behar', 'Thimphu (Bhutan)', 'Phuntsholing'],
  },
  {
    id: 'district-322-h',
    name: 'District 322 H',
    code: '322 H',
    states: ['West Bengal'],
    shortSummary: 'Part of Darjeeling, Kalimpong in the State of West Bengal in India.',
    fullAreasCovered:
      'Part of Darjeeling, Kalimpong in the State of West Bengal in India and further bifurcation in the above revenue Districts/Area here after.',
    keyCities: ['Darjeeling', 'Kalimpong', 'Kurseong', 'Mirik'],
  },
];
