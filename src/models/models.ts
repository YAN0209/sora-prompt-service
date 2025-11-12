interface PromptCategory {
    id: string,
    categoryName: string,
    icon: string,
    index: number,
    createAt: Date,
    updateAt: Date,
    deleteFlag: boolean
}

interface SoraPrompt {
    id: string,
    categoryId: string,
    content: string,
    videoUrl: string,
    index: number,
    createAt: Date,
    updateAt: Date,
    deleteFlag: boolean
}