export default interface FragranceModel {
    _id: string;
    baseNotes: [];
    middleNotes: [];
    topNotes: [];
    fragranceCategory: [];
    likes: [];
    comments: [];
    name: string;
    fragranceType: string;
    sex: string;
    description: string;
    bottleSize: number;
    price: number;
    imageUrl: string;
}