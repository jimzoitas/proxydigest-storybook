import{j as e}from"./iframe-Drn7hyHy.js";/* empty css               */import{c as o}from"./cn-M6QGW1UD.js";import{A,a as u}from"./AlertDialogTrigger-BsajTYrI.js";import{c as x,D as f,a as h,b as j,d as y,e as T}from"./DialogTrigger-CcseAptr.js";import{B as s}from"./button-B-TSfecv.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./useRenderElement-Bg0k3Fo8.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DllDLusv.js";import"./useOnMount-B0erdX5F.js";import"./useAnimationFrame-DjvwBZtr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-C9CS-M-B.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./reason-parts-C2xs1faM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./useValueAsRef-BeL2Wele.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DL_sGpmT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./useTransitionStatus-eNBFq3yi.js";import"./useValueChanged-CGqJW5GD.js";import"./store-NsX_HItp.js";import"./useButton-DlXV7hyX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BsoioPR9.js";import"./composite-DrRmP47D.js";import"./inertValue-B_C88sW4.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./indicator-D4pyetcl.js";import"./Button-BMkS5wRI.js";import"./loader-circle-BqnJySvv.js";import"./createLucideIcon-pBB3pTSO.js";const g=A,C=u,a=x;function n({className:r,children:t,...D}){return e.jsxs(f,{children:[e.jsx(h,{className:"pf-dialog-overlay"}),e.jsx(j,{className:o("pf-dialog-content",r),initialFocus:!0,...D,children:e.jsx("div",{className:"pf-overlay-body",children:t})})]})}function p({className:r,...t}){return e.jsx("div",{className:o("pf-alert-header",r),...t})}function d({className:r,...t}){return e.jsx("div",{className:o("pf-dialog-footer",r),...t})}function c({className:r,...t}){return e.jsx(y,{className:o("pf-alert-title",r),...t})}function m({className:r,...t}){return e.jsx(T,{className:o("pf-dialog-description",r),...t})}n.__docgenInfo={description:"",methods:[],displayName:"AlertDialogContent",props:{className:{required:!1,tsType:{name:"string"},description:""}}};p.__docgenInfo={description:"",methods:[],displayName:"AlertDialogHeader"};d.__docgenInfo={description:"",methods:[],displayName:"AlertDialogFooter"};c.__docgenInfo={description:"",methods:[],displayName:"AlertDialogTitle",props:{className:{required:!1,tsType:{name:"string"},description:""}}};m.__docgenInfo={description:"",methods:[],displayName:"AlertDialogDescription",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const ge={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},i={render:({title:r,description:t})=>e.jsxs(g,{defaultOpen:!0,children:[e.jsx(C,{render:e.jsx(s,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:r}),e.jsx(m,{children:t})]}),e.jsx(d,{children:e.jsx(a,{render:e.jsx(s,{}),children:"Keep editing"})})]})]})},l={render:()=>e.jsx(g,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:"Delete recipe?"}),e.jsx(m,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(a,{render:e.jsx(s,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(a,{render:e.jsx(s,{intent:"destructive"}),children:"Delete"})]})]})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
