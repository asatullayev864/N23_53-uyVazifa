import { Router } from "express";
import controller from '../controller/group.controller.js';

const router = Router();

router
    .post('/', controller.createGroup)
    .get('/', controller.getAllGroups)
    .get('/:id', controller.getGroupById)
    .put('/:id', controller.updateGroup)
    .delete('/:id', controller.deleteGroup)

export default router