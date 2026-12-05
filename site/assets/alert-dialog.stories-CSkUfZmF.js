import{j as e}from"./iframe-DzJC_pz5.js";/* empty css               */import{c as o}from"./cn-M6QGW1UD.js";import{A,a as u}from"./AlertDialogTrigger-D_CCfohR.js";import{c as x,D as f,a as h,b as j,d as y,e as T}from"./DialogTrigger-C-PW8Fip.js";import{B as s}from"./button-DRCxaMDo.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./useRenderElement-DI-VUEeH.js";import"./useOpenInteractionType-CbrZB51i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-jQ2bNSMx.js";import"./useOnMount-BSItqQ9r.js";import"./useAnimationFrame-BX10vh-K.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BQtQpz1U.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./reason-parts-B8AgFhvu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./useValueAsRef-cxVSMg3j.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./useValueChanged-CBcNcRqB.js";import"./store-Bs9Xlo-v.js";import"./useButton-HFbwFBBg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-gQu3TFJH.js";import"./composite-DrRmP47D.js";import"./inertValue-e_XlmhIm.js";import"./usePopupHandleStore-J8YKADGY.js";import"./indicator-CloVE2AV.js";import"./Button-CvTGm8Oy.js";import"./loader-circle-C-XQISZq.js";import"./createLucideIcon-BpZ0CQ0g.js";const g=A,C=u,a=x;function n({className:r,children:t,...D}){return e.jsxs(f,{children:[e.jsx(h,{className:"pf-dialog-overlay"}),e.jsx(j,{className:o("pf-dialog-content",r),initialFocus:!0,...D,children:e.jsx("div",{className:"pf-overlay-body",children:t})})]})}function p({className:r,...t}){return e.jsx("div",{className:o("pf-alert-header",r),...t})}function d({className:r,...t}){return e.jsx("div",{className:o("pf-dialog-footer",r),...t})}function c({className:r,...t}){return e.jsx(y,{className:o("pf-alert-title",r),...t})}function m({className:r,...t}){return e.jsx(T,{className:o("pf-dialog-description",r),...t})}n.__docgenInfo={description:"",methods:[],displayName:"AlertDialogContent",props:{className:{required:!1,tsType:{name:"string"},description:""}}};p.__docgenInfo={description:"",methods:[],displayName:"AlertDialogHeader"};d.__docgenInfo={description:"",methods:[],displayName:"AlertDialogFooter"};c.__docgenInfo={description:"",methods:[],displayName:"AlertDialogTitle",props:{className:{required:!1,tsType:{name:"string"},description:""}}};m.__docgenInfo={description:"",methods:[],displayName:"AlertDialogDescription",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const ge={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},i={render:({title:r,description:t})=>e.jsxs(g,{defaultOpen:!0,children:[e.jsx(C,{render:e.jsx(s,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:r}),e.jsx(m,{children:t})]}),e.jsx(d,{children:e.jsx(a,{render:e.jsx(s,{}),children:"Keep editing"})})]})]})},l={render:()=>e.jsx(g,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:"Delete recipe?"}),e.jsx(m,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(a,{render:e.jsx(s,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(a,{render:e.jsx(s,{intent:"destructive"}),children:"Delete"})]})]})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: ({
    title,
    description
  }) => <AlertDialog defaultOpen>
      <AlertDialogTrigger render={<Button emphasis="secondary" />}>
        Open alert
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>Keep editing</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete recipe?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the recipe and its versions. It can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </AlertDialogClose>
          <AlertDialogClose render={<Button intent="destructive" />}>
            Delete
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...l.parameters?.docs?.source}}};const De=["Playground","Destructive"];export{l as Destructive,i as Playground,De as __namedExportsOrder,ge as default};
