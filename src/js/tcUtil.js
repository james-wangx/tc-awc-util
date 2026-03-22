import soaService from "soa/kernel/soaService";

export const getNRPatternsWithCounters = async (typeName, propName) => {
    return soaService.post("Core-2008-06-DataManagement", "getNRPatternsWithCounters", {
        vAttachInfo: [{
            typeName,
            propName
        }]
    });
};

export const getNextIds = async (typeName, propName, pattern) => {
    return soaService.post("Core-2008-06-DataManagement", "getNextIds", {
        vInfoForNextId: [{
            typeName,
            propName,
            pattern: pattern ? pattern : ""
        }]
    });
};

export const createItem = async (property, container, relationType) => {
    return soaService.post("Core-2006-03-DataManagement", "createItems", {
        properties: [property],
        container,
        relationType
    });
};

export const geneateRevisionId = async (item, itemType) => {
    return soaService.post("Core-2006-03-DataManagement", "generateRevisionIds", {
        input: [{
            item,
            itemType
        }]
    });
};

export const revise2 = async (info) => {
    return soaService.post("Core-2008-06-DataManagement", "revise2", {
        info: [info]
    });
};

export const createDatasets = async (input) => {
    return soaService.post("Core-2008-06-DataManagement", "createDatasets2", { input });
};

export const createDataset = async (input) => {
    return createDatasets([input]);
};

export const getProperties = async (object, attributes) => {
    return soaService.post('Core-2006-03-DataManagement', 'getProperties', {
        objects: [object],
        attributes
    });
}

export const setProperties = async (object, vecNameVal) => {
    return soaService.post('Core-2010-09-DataManagement', 'setProperties', {
        info: [{
            object,
            vecNameVal
        }]
    });
}

export default {
    getNRPatternsWithCounters,
    getNextIds,
    createItem,
    geneateRevisionId,
    revise2,
    createDatasets,
    createDataset,
    getProperties,
    setProperties
};
