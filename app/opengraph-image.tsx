import { ImageResponse } from 'next/og';
export const alt='INSFP 2026/2027, Cisco de A à Z';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Image(){return new ImageResponse(<div style={{display:'flex',width:'100%',height:'100%',background:'#0A0E1A',color:'#f1f5ff',padding:'75px 85px',flexDirection:'column',justifyContent:'center',border:'20px solid #15243a'}}><div style={{display:'flex',color:'#48e4fa',fontSize:32,letterSpacing:5}}>PRÉPARATION BTS / 2026–2027</div><div style={{display:'flex',fontSize:104,fontWeight:700,letterSpacing:-6,marginTop:16}}>Cisco de A à Z</div><div style={{display:'flex',color:'#a1b1c8',fontSize:40,marginTop:20}}>37 chapitres de révision en français</div></div>,size);}
