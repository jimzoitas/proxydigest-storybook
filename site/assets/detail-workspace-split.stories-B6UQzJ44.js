import{j as i}from"./iframe-RWLuQ0a3.js";import{D as n}from"./detail-workspace-split-DT5tpR4x.js";import{T as p}from"./text-DYLJZSRI.js";import{I as m}from"./input-kRsehe38.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-BELmygvs.js";import"./react-resizable-panels.browser-_Fr6lcw_.js";import"./use-mobile-viewport-D-Ido1WY.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-SkI7qQmk.js";import"./createLucideIcon-D8Rx1YoL.js";import"./tooltip-C8dqvjVN.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D6yFP6_I.js";import"./ReactStore-CySpTapN.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-zY6kwNI0.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./useRenderElement-D4yMunA_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D3YI_77A.js";import"./with-selector-UKznGIJp.js";import"./FloatingRootStore-WWJMNVBy.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./useAnimationFrame-GGA6eLII.js";import"./useOnMount-4UcIsMnh.js";import"./useTimeout-C7OGoksD.js";import"./useTransitionStatus-BXeJyxnv.js";import"./store-C-9ZqDRu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CIn9AVQq.js";import"./useBaseUiId-DaUpx7IG.js";import"./safePolygon-BUmBwIyO.js";import"./useFocus-KudqZVOb.js";import"./usePopupHandleStore-Cjpfynhp.js";import"./FloatingPortalLite-De2rWjGr.js";import"./usePositioner-DybfV0wY.js";import"./DirectionContext-DMf1X8QK.js";import"./useRender-D5bMo02X.js";/* empty css                    */import"./Input-DqJbXKZL.js";import"./useSetFieldFocused-Dy9xqa5N.js";import"./useValueChanged-BEz-nwWe.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    density: "dense"
  },
  decorators: [Story => <div className="pf-detail-split-story-narrow">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText("Recipe draft")).toBeVisible();
    await expect(canvas.getByText("Combine the ingredients.")).toBeVisible();
    // Portable stories have no layout engine. Browsers apply the dense container query.
    if (canvasElement.getBoundingClientRect().width > 0) {
      await expect(canvas.queryByRole("separator")).not.toBeInTheDocument();
    }
  }
}`,...o.parameters?.docs?.source}}};const me=["Standard","Dense","DenseInNarrowRegion"];export{r as Dense,o as DenseInNarrowRegion,t as Standard,me as __namedExportsOrder,pe as default};
