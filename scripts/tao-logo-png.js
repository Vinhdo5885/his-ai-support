// Khôi phục 5 PNG logo/icon từ assets/logo-base64.json (Node stdlib, không thư viện).
// Cần chạy một lần sau khi clone: node scripts/tao-logo-png.js
// Lý do: đường đẩy GitHub connector của Muse chỉ nhận file text UTF-8, không binary;
// PNG là định dạng đúng và GitHub chứa PNG bình thường, đây chỉ là giới hạn của đường đẩy.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const out=process.argv[2]?path.resolve(process.argv[2]):path.join(root,'extension');
const data=JSON.parse(fs.readFileSync(path.join(root,'assets','logo-base64.json'),'utf8'));
fs.mkdirSync(out,{recursive:true});
for(const [name,b64] of Object.entries(data.files)){
  if(!/^[a-z0-9]+\.png$/.test(name)) throw new Error('Tên file lạ: '+name);
  const buf=Buffer.from(b64,'base64');
  if(buf.subarray(0,8).toString('hex')!=='89504e470d0a1a0a') throw new Error(name+' không phải PNG');
  fs.writeFileSync(path.join(out,name),buf); console.log(name,buf.length,'byte');
}
console.log('Đã tạo đủ PNG vào',out);
