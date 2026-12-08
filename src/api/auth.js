import axios from '@/utils/axios.js'

export const userLoginService = async ({Account , password}) => axios.post('/scnuoj-user/user/login', {
    userAccount: Account,
    password: password
});


export const teamLoginService = async ({Account , password}) => axios.post('/scnuoj-contest/regular/contest/login', {
    teamAccount: Account,
    password: password
});
export const registerService = data => axios.post('/scnuoj-user/user/register', data)
