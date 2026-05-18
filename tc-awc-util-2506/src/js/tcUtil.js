import soaService from "soa/kernel/soaService";
import logger from "js/logger";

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
    return soaService.post("Core-2008-06-DataManagement", "createDatasets2", {input});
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

export const getSavedQueries = async () => {
    return soaService.post('Query-2006-03-SavedQuery', 'getSavedQueries', {});
}

export const getSavedQueryByName = async (queryName) => {
    const response = await getSavedQueries();

    for (let query of response.queries) {
        if (query.name === queryName) {
            return query.query;
        }
    }

    return null;
}

export const executeSavedQueries = async (queryName, queryEntries, queryValues) => {
    let query = await getSavedQueryByName(queryName);

    return soaService.post('Query-2008-06-SavedQuery', 'executeSavedQueries', {
        input: [{
            query,
            entries: queryEntries,
            values: queryValues,
            maxNumToReturn: 0,
            resultsType: 0
        }]
    });
}

export const queryAll = async (queryName, queryEntries, queryValues) => {
    let results = await executeSavedQueries(queryName, queryEntries, queryValues);

    return results.arrayOfResults[0]?.objectUIDS;
}

export const getPrefValuesByName = async (prefName) => {
    let result = await soaService.post("Administration-2012-09-PreferenceManagement", "getPreferences", {
        preferenceNames: [prefName]
    });

    return result.response[0]?.values?.values;
}

export const createRelations = async (primaryObjects, secondaryObjects, relationType) => {
    let input = [];

    for (let primaryObject of primaryObjects) {
        for (let secondaryObject of secondaryObjects) {
            input.push({
                relationType,
                primaryObject,
                secondaryObject
            });
        }
    }

    let result = await soaService.post("Core-2006-03-DataManagement", "createRelations", {input});
    logger.info("result = ", result);
}

export const bypass = async (isBypass) => {
    await soaService.post("Core-2007-12-Session", "setUserSessionState", {
        pairs: [
            {
                name: "bypassFlag",
                value: String(isBypass)
            }
        ]
    })
}

export const assignResources = async (schedule, tasks, resources) => {
    logger.info("assignResources");
    let input = {
        schedule,
        createAssignments: []
    };

    for (let [index, resource] of resources.entries()) {
        input.createAssignments.push({
            resource,
            task: tasks[index],
            assignedPercent: 100,
            isPlaceHolder: false
        });
    }
    logger.info("input = ", input);

    let result = await soaService.post("ProjectManagement-2015-07-ScheduleManagement", "assignResources", input);

    logger.info("result = ", result);
}

export default {
    assignResources,
    getNRPatternsWithCounters,
    getNextIds,
    createItem,
    createRelations,
    geneateRevisionId,
    revise2,
    createDatasets,
    createDataset,
    getProperties,
    setProperties,
    getPrefValuesByName,
    getSavedQueries,
    getSavedQueryByName,
    executeSavedQueries,
    queryAll,
    bypass
};
