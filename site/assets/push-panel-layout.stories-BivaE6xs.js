import{j as r}from"./iframe-D0xNt0SJ.js";import{P as s}from"./push-panel-layout-DRMlHzMB.js";import{T as i}from"./text-BeW-Pbw4.js";import{B as p}from"./button-Dr0OIhQk.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-DCZ3shBO.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-m1vHXRg0.js";import"./ReactStore-DAxdj1Np.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DmjD0NLx.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./useRenderElement-D9GLNK89.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D7PrDDmj.js";import"./with-selector-DkOoq3Nq.js";import"./FloatingRootStore-BSdvZbaU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./useAnimationFrame-CocdTabW.js";import"./useOnMount-CfbaswBk.js";import"./useTimeout-BxdbtGE3.js";import"./useTransitionStatus-CsnvVUWz.js";import"./store-CZgHIwqD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B-6A0nWU.js";import"./useBaseUiId-D16seD9D.js";import"./safePolygon-CbTg5juN.js";import"./useFocus-Cg5qDFwP.js";import"./usePopupHandleStore-jFTB02BH.js";import"./FloatingPortalLite-DghdrfOC.js";import"./usePositioner-kS5a9jJ9.js";import"./DirectionContext-BlAZe7wD.js";import"./useRender-cjxyjSJ3.js";import"./indicator-B3OGTIT_.js";import"./Button-DtrcIAoJ.js";import"./useButton-CT0PrBrU.js";import"./loader-circle-BcO4-Sq1.js";import"./createLucideIcon-3e0SK1Ft.js";const te={title:"Design System Package/Push Panel Layout",component:s,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(i,{children:"Panel content"})}),children:r.jsx(i,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},t={},o={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(i,{children:"Continue browsing documents with the preview open."})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
