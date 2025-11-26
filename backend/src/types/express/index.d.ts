declare namespace Express {
  export interface Multer {
    File: {
      /** Name of the form field associated with this file */
      fieldname: string;
      /** Original name of the uploaded file */
      originalname: string;
      /** Encoding type of the file */
      encoding: string;
      /** MIME type of the file */
      mimetype: string;
      /** Temporary location of the uploaded file */
      path: string;
      /** File size in bytes */
      size: number;
      /** Destination folder */
      destination: string;
      /** Filename assigned by multer */
      filename: string;
    };
  }
}
