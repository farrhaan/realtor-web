import type { DdfProperty, DdfRoom } from "@/types/ddf"
import type {
    Listing,
    ListingCategory,
    ListingRoom,
    ListingStatus,
    TransactionType,
} from "@/types/listing"

function normalizeStatus(
    status: string
): ListingStatus {
    const value = status.toLowerCase()

    if (
        value.includes("leased") ||
        value.includes("lease")
    ) {
        return "leased"
    }

    if (
        value.includes("sold") ||
        value.includes("closed")
    ) {
        return "sold"
    }

    return "active"
}
function normalizeTransactionType(
    property: DdfProperty
): TransactionType {
    if (
        property.LeaseAmount != null ||
        property.TotalActualRent != null ||
        property.LeasePerUnit != null
    ) {
        return "lease"
    }

    return "sale"
}

function normalizeCategory(
    property: DdfProperty
): ListingCategory {
    const text = [
        property.PropertySubType,
        ...property.BusinessType,
        ...property.StructureType,
        ...property.PossibleUse,
    ]
        .join(" ")
        .toLowerCase()

    const commercialTerms = [
        "commercial",
        "office",
        "retail",
        "industrial",
        "warehouse",
        "investment",
    ]

    if (
        commercialTerms.some((term) =>
            text.includes(term)
        )
    ) {
        return "commercial"
    }

    return "residential"
}
function buildFeatureGroups(
    property: DdfProperty
) {
    const groups = []

    if (property.Appliances.length) {
        groups.push({
            group: "Appliances",
            items: property.Appliances,
        })
    }

    if (property.ExteriorFeatures.length) {
        groups.push({
            group: "Exterior",
            items: property.ExteriorFeatures,
        })
    }

    if (property.InteriorFeatures?.length) {
        groups.push({
            group: "Interior",
            items: property.InteriorFeatures,
        })
    }

    if (property.Heating.length) {
        groups.push({
            group: "Heating",
            items: property.Heating,
        })
    }

    if (property.Cooling.length) {
        groups.push({
            group: "Cooling",
            items: property.Cooling,
        })
    }

    if (property.ParkingFeatures.length) {
        groups.push({
            group: "Parking",
            items: property.ParkingFeatures,
        })
    }

    if (property.Basement.length) {
        groups.push({
            group: "Basement",
            items: property.Basement,
        })
    }

    return groups
}

function normalizeRoom(
    room: DdfRoom
): ListingRoom {
    return {
        type: room.RoomType,

        description:
            room.RoomDescription ?? undefined,

        dimensions:
            room.RoomDimensions ?? undefined,

        level:
            room.RoomLevel ?? undefined,

        length:
            room.RoomLength ?? undefined,

        width:
            room.RoomWidth ?? undefined,

        units:
            room.RoomLengthWidthUnits ?? undefined,
    }
}

export function normalizeDdfListing(
    property: DdfProperty
): Listing {
    return {
        id: property.ListingKey,

        mlsNumber: property.ListingId,

        status: normalizeStatus(
            property.StandardStatus
        ),

        transactionType: normalizeTransactionType(
            property
        ),

        category: normalizeCategory(
            property
        ),

        propertyType:
            property.PropertySubType ?? "",

        price:
            property.ListPrice ?? 0,

        location: {
            address:
                property.UnparsedAddress ?? "",

            streetNumber:
                property.StreetNumber ?? undefined,

            streetName:
                property.StreetName ?? undefined,

            streetSuffix:
                property.StreetSuffix ?? undefined,

            unitNumber:
                property.UnitNumber ?? undefined,

            city:
                property.City ?? "",

            province:
                property.StateOrProvince ?? "",

            postalCode:
                property.PostalCode ?? undefined,

            country:
                property.Country ?? undefined,

            neighborhood:
                property.SubdivisionName ?? undefined,

            region:
                property.CityRegion ?? undefined,

            latitude:
                property.Latitude ?? undefined,

            longitude:
                property.Longitude ?? undefined,
        },

        bedrooms:
            property.BedroomsTotal ?? 0,

        bedroomsAboveGrade:
            property.BedroomsAboveGrade ?? undefined,

        bedroomsBelowGrade:
            property.BedroomsBelowGrade ?? undefined,

        bathrooms:
            property.BathroomsTotalInteger ?? 0,

        bathroomsPartial:
            property.BathroomsPartial ?? undefined,

        sqft:
            property.LivingArea ?? undefined,

        livingArea: {
            value:
                property.LivingArea ?? undefined,

            minimum:
                property.LivingAreaMinimum ?? undefined,

            maximum:
                property.LivingAreaMaximum ?? undefined,

            units:
                property.LivingAreaUnits ?? undefined,
        },

        parking: {
            total:
                property.ParkingTotal ?? undefined,

            features:
                property.ParkingFeatures ?? [],
        },

        yearBuilt:
            property.YearBuilt ?? undefined,

        stories:
            property.Stories ?? undefined,

        taxes: {
            annualAmount:
                property.TaxAnnualAmount ?? undefined,

            year:
                property.TaxYear ?? undefined,
        },

        lease: {
            amount:
                property.LeaseAmount ?? undefined,

            amountPerUnit:
                property.LeasePerUnit ?? undefined,

            totalActualRent:
                property.TotalActualRent ?? undefined,
        },

        lot: {
            sizeArea:
                property.LotSizeArea ?? undefined,

            sizeDimensions:
                property.LotSizeDimensions ?? undefined,

            features:
                property.LotFeatures ?? [],

            frontage:
                property.FrontageLengthNumeric ?? undefined,

            frontageUnits:
                property.FrontageLengthNumericUnits ?? undefined,
        },

        description:
            property.PublicRemarks ?? "",

        directions:
            property.Directions ?? undefined,

        features: buildFeatureGroups(property),

        appliances:
            property.Appliances ?? [],

        heating:
            property.Heating ?? [],

        cooling:
            property.Cooling ?? [],

        flooring:
            property.Flooring ?? [],

        basement:
            property.Basement ?? [],

        exteriorFeatures:
            property.ExteriorFeatures ?? [],

        foundationDetails:
            property.FoundationDetails ?? [],

        securityFeatures:
            property.SecurityFeatures ?? [],

        poolFeatures:
            property.PoolFeatures ?? [],

        roof:
            property.Roof ?? [],

        fencing:
            property.Fencing ?? [],

        waterSource:
            property.WaterSource ?? [],

        sewer:
            property.Sewer ?? [],

        electric:
            property.Electric ?? [],

        rooms:
            property.Rooms.map(normalizeRoom),

        businessTypes:
            property.BusinessType ?? [],

        possibleUses:
            property.PossibleUse ?? [],

        structureTypes:
            property.StructureType ?? [],

        zoning:
            property.Zoning ?? undefined,

        zoningDescription:
            property.ZoningDescription ?? undefined,

        waterBodyName:
            property.WaterBodyName ?? undefined,

        fireplace: {
            hasFireplace:
                property.FireplaceYN,

            total:
                property.FireplacesTotal ?? undefined,
        },

        images:
            property.Media
                .sort((a, b) => a.Order - b.Order)
                .map((media) => ({
                    url: media.MediaURL,

                    alt:
                        media.LongDescription ??
                        "Property photo",

                    order: media.Order,

                    preferred:
                        media.PreferredPhotoYN,
                })),

        latitude:
            property.Latitude ?? undefined,

        longitude:
            property.Longitude ?? undefined,

        featured: false,

        metadata: {
            listingUrl:
                property.ListingURL ?? undefined,

            mlsNumber:
                property.ListingId,

            listedAt:
                property.OriginalEntryTimestamp,

            modifiedAt:
                property.ModificationTimestamp,

            photosCount:
                property.PhotosCount,

            listingOffice:
                property.ListAOR,

            listingOfficeKey:
                property.ListAORKey,
        },
    }
}