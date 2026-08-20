export interface DdfMedia {
    MediaKey: string
    ResourceRecordKey: string
    LongDescription: string | null
    MediaURL: string
    Order: number
    PreferredPhotoYN: boolean
    MediaCategory: string
}

export interface DdfRoom {
    RoomKey: string
    ListingKey: string
    ListingId: string
    RoomDescription: string | null
    RoomDimensions: string | null
    RoomLength: number | null
    RoomLevel: string | null
    RoomWidth: number | null
    RoomLengthWidthUnits: string | null
    RoomType: string
}

export interface DdfProperty {
    ListingId: string
    ListingKey: string

    StandardStatus: string
    PropertySubType: string

    DocumentsAvailable: string[]

    LeaseAmount: number | null
    BusinessType: string[]
    LeasePerUnit: string | null

    LotFeatures: string[]
    LotSizeArea: number | null
    LotSizeDimensions: string | null

    PoolFeatures: string[]
    PossibleUse: string[]

    FrontageLengthNumeric: number | null
    FrontageLengthNumericUnits: string | null

    Fencing: string[]

    Appliances: string[]
    SecurityFeatures: string[]

    TotalActualRent: number | null

    OriginalEntryTimestamp: string
    ModificationTimestamp: string

    PublicRemarks: string | null

    ListPrice: number | null
    ListingURL: string | null
    PhotosCount: number

    ListAOR: string
    ListAORKey: string

    UnparsedAddress: string | null
    PostalCode: string | null

    SubdivisionName: string | null

    StateOrProvince: string | null

    StreetDirPrefix: string | null
    StreetDirSuffix: string | null
    StreetName: string | null
    StreetNumber: string | null
    StreetSuffix: string | null
    UnitNumber: string | null

    Country: string | null
    City: string | null
    Directions: string | null

    Latitude: number | null
    Longitude: number | null

    CityRegion: string | null

    GeocodeManualYN: boolean

    ParkingTotal: number | null

    YearBuilt: number | null

    BathroomsPartial: number | null
    BathroomsTotalInteger: number | null

    BedroomsTotal: number | null

    LivingArea: number | null
    LivingAreaUnits: string | null

    LivingAreaMinimum: number | null
    LivingAreaMaximum: number | null

    FireplacesTotal: number | null
    FireplaceYN: boolean

    Heating: string[]
    FoundationDetails: string[]
    Basement: string[]
    InteriorFeatures: string[]
    ExteriorFeatures: string[]
    Flooring: string[]
    ParkingFeatures: string[]
    Cooling: string[]
    PropertyCondition: string[]
    Roof: string[]

    Stories: number | null

    BedroomsAboveGrade: number | null
    BedroomsBelowGrade: number | null

    Zoning: string | null
    ZoningDescription: string | null

    TaxAnnualAmount: number | null
    TaxBlock: string | null
    TaxLot: string | null
    TaxYear: number | null

    StructureType: string[]
    WaterSource: string[]
    WaterBodyName: string | null
    Sewer: string[]
    Electric: string[]

    Media: DdfMedia[]
    Rooms: DdfRoom[]
}