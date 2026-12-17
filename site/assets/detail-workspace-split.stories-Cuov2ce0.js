import{j as i}from"./iframe-CcA-K3iZ.js";import{D as n}from"./detail-workspace-split-CEDJGqbR.js";import{T as p}from"./text-FzUQJPXt.js";import{I as m}from"./input-DwAtwn5V.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-mmsl8iEe.js";import"./react-resizable-panels.browser-5OXq7zQD.js";import"./use-mobile-viewport-BjdRevSr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-CtTKDUn8.js";import"./createLucideIcon-BhiiPzRF.js";import"./tooltip-z56qLzQc.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BgCic9LL.js";import"./ReactStore-DPG_AU6i.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-4_3bomI6.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./useRenderElement-C62I_SIs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./useAnimationFrame-kSzZBx6D.js";import"./useOnMount-BGZOLqa5.js";import"./useTimeout-BlCfipDM.js";import"./useTransitionStatus-C0--u-VL.js";import"./store-BLMwkBbw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DMQ7HHg1.js";import"./useBaseUiId-CFXOoR-P.js";import"./safePolygon-_fIl-01B.js";import"./useFocus-DUrt_qF8.js";import"./usePopupHandleStore-CgeD_fzA.js";import"./FloatingPortalLite-yMqxjbTP.js";import"./usePositioner-occ3hYkP.js";import"./DirectionContext-DTgzKQjn.js";import"./useRender-C4XCv22d.js";/* empty css                    */import"./Input-DHGBJyHN.js";import"./useSetFieldFocused-CSkoAB1o.js";import"./useValueChanged-CKhFOs2Z.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
