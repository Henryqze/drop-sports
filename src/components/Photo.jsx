import {cloudinaryImage} from '../data/cloudinary';

export default function Photo({publicId, deliveryWidth, ...imageProps}) {
    return <img {...imageProps} src={cloudinaryImage(publicId, deliveryWidth)}/>;
}
