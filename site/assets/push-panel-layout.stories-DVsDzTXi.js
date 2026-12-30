import{j as r}from"./iframe-C9X2rscR.js";import{P as m}from"./push-panel-layout-DfeXkqx3.js";import{T as p}from"./text-DJJ42gfp.js";import{B as s}from"./button-DQTiNWeJ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-60FP-GYu.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DBVuqlRE.js";import"./ReactStore-Ds1B4rqE.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DMWqSN9D.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./useRenderElement-BF1zfwAb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C3QiaH1K.js";import"./with-selector-B8Dkk0Cf.js";import"./FloatingRootStore-QpSR1wqQ.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./useAnimationFrame-ByqeIwlU.js";import"./useOnMount-BiU4gdj1.js";import"./useTimeout-DYneosaP.js";import"./useTransitionStatus-DSUSpoRc.js";import"./store-DrBbQ5oQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BBHwHjBc.js";import"./useBaseUiId-CaaBanrM.js";import"./safePolygon-ByWRx4ub.js";import"./useFocus-EIH8P9xA.js";import"./usePopupHandleStore-BpCHfbCx.js";import"./FloatingPortalLite-CJszSQCF.js";import"./usePositioner-D3dCigVI.js";import"./DirectionContext-gMVQnqdx.js";import"./useRender-CT2J83i_.js";import"./loader-circle-DahMtjSj.js";import"./createLucideIcon-DcyWcAAE.js";import"./sparkle-3Vt41IHK.js";import"./plus-DuIFiJBr.js";import"./sparkles-Ul50C90g.js";import"./indicator-D9ksy_cW.js";import"./Button-25jaFS2X.js";import"./useButton-B4Ehj8gX.js";const ie={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(s,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(p,{children:"Panel content"})}),children:r.jsx(p,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(s,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(p,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};const pe=["Playground","OpenByDefault","Preview","CollectionInset"];export{n as CollectionInset,t as OpenByDefault,o as Playground,a as Preview,pe as __namedExportsOrder,ie as default};
