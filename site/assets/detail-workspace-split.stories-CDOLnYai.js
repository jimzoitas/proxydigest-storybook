import{j as i}from"./iframe-D6k73QMm.js";import{D as n}from"./detail-workspace-split-CSuwUcM9.js";import{T as p}from"./text-Cc1B8DwV.js";import{I as m}from"./input-DK594Y17.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-DBM1MJAR.js";import"./react-resizable-panels.browser-C-xQeni2.js";import"./use-mobile-viewport-BmK6FBlh.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-Bu-1gs3Y.js";import"./createLucideIcon-52Hc16Tq.js";import"./tooltip-AXQ4A0QT.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-bl8ZCcll.js";import"./ReactStore-DtOnUjMs.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DWHT1-1V.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./useRenderElement-DLWMr79r.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./useAnimationFrame-BfsboZNv.js";import"./useOnMount-DgOuQNCk.js";import"./useTimeout-6_PgqXpK.js";import"./useTransitionStatus-C7fwhdXF.js";import"./store-B79kwABN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CaeD96w0.js";import"./useBaseUiId-CwyRumm4.js";import"./safePolygon-C075Vuvf.js";import"./useFocus-BM4Wq0zy.js";import"./usePopupHandleStore-Bpa3Akzr.js";import"./FloatingPortalLite-mhAbl8KQ.js";import"./usePositioner-TgvubrMy.js";import"./DirectionContext-5djFap7b.js";import"./useRender-Lj5gCJuO.js";/* empty css                    */import"./Input-C-cZMT97.js";import"./useSetFieldFocused-CBKneqea.js";import"./useValueChanged-BCK7ajwh.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
