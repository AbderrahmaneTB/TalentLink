import { Router } from "express";
import { addcv,getcv,searchcv} from "../controlers/talentinfocontrolers.js";

const cvrouter = Router();

cvrouter.post('/addcv', addcv); 
cvrouter.get('/getcv', getcv);
cvrouter.get('/searchcv', searchcv);

export default cvrouter; 