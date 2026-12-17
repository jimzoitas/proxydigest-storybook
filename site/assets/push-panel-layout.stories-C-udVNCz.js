import{j as r}from"./iframe-BO8qwF3U.js";import{P as s}from"./push-panel-layout-Dlc-HFeC.js";import{T as i}from"./text-CajoOAqo.js";import{B as p}from"./button-BCZrWqiR.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BnrLWnt-.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CCkoXjL8.js";import"./ReactStore-v6qU-lRC.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bnjx8ex8.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./useRenderElement-CQTZMYhI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CI4ExhLb.js";import"./with-selector-92Sr4bnX.js";import"./FloatingRootStore-DvNI61_t.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./useAnimationFrame-Cg75LZEs.js";import"./useOnMount-v9iYAIih.js";import"./useTimeout-BOz7Mrvq.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./store-CMS19Kdq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CU6rYCiB.js";import"./useBaseUiId-CRMKEYDc.js";import"./safePolygon-DQ8-1cH7.js";import"./useFocus-S7d_z8Pi.js";import"./usePopupHandleStore-DL3hP92D.js";import"./FloatingPortalLite-Dqk1IbrT.js";import"./usePositioner-Dm0_QklR.js";import"./DirectionContext--aLiqhlN.js";import"./useRender-CqLjSR56.js";import"./indicator-BAyCcRcj.js";import"./Button-pyGV5H6S.js";import"./useButton-ByW4Oq1S.js";import"./loader-circle-BMd8Pvcj.js";import"./createLucideIcon-DBy6UvyE.js";const te={title:"Design System Package/Push Panel Layout",component:s,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(i,{children:"Panel content"})}),children:r.jsx(i,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},t={},o={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(i,{children:"Continue browsing documents with the preview open."})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    placement: "end",
    defaultOpen: true,
    toolbar: ({
      open,
      toggle
    }) => <Button emphasis="secondary" aria-expanded={open} onClick={toggle}>
        Preview
      </Button>,
    panel: ({
      open
    }) => <aside aria-label="Preview" hidden={!open}>
        The selected document appears here.
      </aside>,
    children: <Text>Continue browsing documents with the preview open.</Text>
  }
}`,...a.parameters?.docs?.source}}};const oe=["Playground","OpenByDefault","Preview"];export{o as OpenByDefault,t as Playground,a as Preview,oe as __namedExportsOrder,te as default};
