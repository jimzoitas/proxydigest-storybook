import{j as r}from"./iframe-CdrNzxbz.js";import{P as m}from"./push-panel-layout-DBloRCCR.js";import{T as s}from"./text-bqLhd7sH.js";import{B as p}from"./button-HpLt84l5.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-D_RLEo-p.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-fcQ3xOzU.js";import"./ReactStore-DB0BKsbq.js";import"./index-CPO8H2r3.js";import"./index-CFPugEna.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CnUTA2QZ.js";import"./useIsoLayoutEffect-sX-TpW2v.js";import"./useRenderElement-DO47HeAi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DA7PeRlh.js";import"./with-selector-BV7pvjIQ.js";import"./FloatingRootStore-DwR2RkPr.js";import"./useOpenChangeComplete-C2GINt8o.js";import"./useAnimationFrame-BobLCPCK.js";import"./useOnMount-BBvqt76J.js";import"./useTimeout-Biw_-IYa.js";import"./useTransitionStatus-Cko40ta9.js";import"./store-8B0uVQex.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CuYQlG44.js";import"./useBaseUiId-BE5F3B6b.js";import"./safePolygon-Cli8lP8G.js";import"./useFocus-DmiwuYRK.js";import"./usePopupHandleStore-DJ8ehgLk.js";import"./FloatingPortalLite-CnU-FfGp.js";import"./usePositioner-5L5ONOOG.js";import"./DirectionContext-BTWO0dPR.js";import"./useRender-CuOTp6z7.js";import"./indicator-fZ7KLxPY.js";import"./Button-hopFgkWB.js";import"./useButton-DTBWTUlJ.js";import"./loader-circle-BfBfwljS.js";import"./createLucideIcon-DHIYYEhu.js";const te={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(s,{children:"Panel content"})}),children:r.jsx(s,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(s,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    toolbarGap: "comfortable"
  }
}`,...n.parameters?.docs?.source}}};const ae=["Playground","OpenByDefault","Preview","CollectionInset"];export{n as CollectionInset,t as OpenByDefault,o as Playground,a as Preview,ae as __namedExportsOrder,te as default};
