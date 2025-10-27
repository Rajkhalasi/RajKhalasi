import formidable from 'formidable';
import fs from 'fs';
import { supabaseAdmin } from '../../lib/supabaseAdmin';

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end('Method Not Allowed');
  const adminSecret = req.headers['x-admin-secret'] || '';
  if(adminSecret !== process.env.ADMIN_UPLOAD_SECRET){
    return res.status(401).json({ error: 'Unauthorized - set ADMIN_UPLOAD_SECRET in Vercel' });
  }

  const form = new formidable.IncomingForm();
  form.parse(req, async (err, fields, files) => {
    if(err) return res.status(500).json({ error: 'Parsing error' });
    const file = files.file;
    const data = fs.readFileSync(file.filepath);
    const fileName = `${Date.now()}_${file.originalFilename}`;
    const bucket = 'uploads';
    try{
      const { error: uploadError } = await supabaseAdmin.storage.from(bucket).upload(fileName, data, { contentType: file.mimetype });
      if(uploadError) throw uploadError;
      const publicUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${bucket}/${encodeURIComponent(fileName)}`;
      await supabaseAdmin.from('comics').insert([{ title: fields.title || file.originalFilename, file_path: fileName }]);
      return res.status(200).json({ url: publicUrl, path: fileName });
    }catch(e){
      console.error(e);
      return res.status(500).json({ error: e.message });
    }
  });
}
