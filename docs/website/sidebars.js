module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/search-index',
                'nodes/answer-model',
                'nodes/faithfulness-checker'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/model-to-index',
                'relationships/answer-model-to-faithfulness-checker',
                'relationships/search-index-to-faithfulness-checker'
            ],
        },
    ],
};

