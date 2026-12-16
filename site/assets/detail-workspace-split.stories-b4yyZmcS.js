import{j as i}from"./iframe-DjsGA563.js";import{D as n}from"./detail-workspace-split-0GXzoQ5t.js";import{T as p}from"./text-DfWDV7w7.js";import{I as m}from"./input-DbiwwwjZ.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-G5AF_LRw.js";import"./react-resizable-panels.browser-0GemMFOb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DAktm0k3.js";import"./createLucideIcon-Z8D7NMCU.js";import"./tooltip--ia1LwnA.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DEV1e4xh.js";import"./ReactStore-BxmY4qQb.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ClmrBGL2.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useRenderElement-CdVmce1l.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useAnimationFrame-DvfagH1N.js";import"./useOnMount-C-5MPYQ6.js";import"./useTimeout-DK4S4qgE.js";import"./useTransitionStatus-VcGj0kkd.js";import"./store-CXPUS8cP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bf0fLaIa.js";import"./useBaseUiId-B-ujyHsJ.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./useRender-IyT20ebX.js";/* empty css                    */import"./Input-B3wxPsq3.js";import"./useSetFieldFocused-BkEjYoK_.js";import"./useValueChanged-B2pNf4dw.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Standard","Dense","DenseInNarrowRegion"];export{r as Dense,o as DenseInNarrowRegion,t as Standard,pe as __namedExportsOrder,ne as default};
