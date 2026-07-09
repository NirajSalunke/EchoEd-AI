import { v2 as cloudinary } from 'cloudinary';
export async function useCloudinary(filePath:string,org_id:any) {

    // Configuration
    cloudinary.config({ 
        cloud_name: 'dlynqdi5u', 
        api_key: '794833766135176', 
        api_secret: 'qG6i668BLZIpbQOCGad3JF6Knt8' // Click 'View API Keys' above to copy your API secret
    });
    //CLOUDINARY_URL=cloudinary://794833766135176:qG6i668BLZIpbQOCGad3JF6Knt8@dlynqdi5u
    
    // Upload an image
        // console.log(filePath)
     const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto", 
      folder: `pdfs/${org_id}`,
        use_filename: true,     
      unique_filename: true
    });
       
    // console.log(result);
    // console.log("format",result.format);
     return {
      public_id: result.public_id,
      url: result.secure_url,   
      format: result.format,     
      bytes: result.bytes,       
      created_at: result.created_at
    };
    //optimising need to be carried out 
}