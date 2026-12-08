import axios from '@/utils/axios.js'

export const userManagerListService = async ({search, currentPage, pageSize}) => axios.get('/scnuoj-user/admin/userManager/userList', {
    params: {
        search: search,
        current: currentPage,
        size: pageSize
    }
});

export const userDelByUserAccount = async(userAccount) => axios.post('/scnuoj-user/admin/usermanager/delete', {
    userAccount: userAccount
});