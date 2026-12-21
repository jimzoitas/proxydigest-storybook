import{j as i}from"./iframe-473M46_c.js";import{D as n}from"./detail-workspace-split-Dg3rXO1n.js";import{T as p}from"./text-BajMzvNq.js";import{I as m}from"./input-CeF4uxuN.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-BlJwMKmc.js";import"./react-resizable-panels.browser-LczMBmDU.js";import"./use-mobile-viewport-s7rkuyCS.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-xyzBJEat.js";import"./createLucideIcon-BWvRca_2.js";import"./tooltip-MM3uS-uE.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-HLccSbUK.js";import"./ReactStore-CNlkUu0G.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dn-mUsUm.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./useRenderElement-D6w3pe3F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./useTimeout-D-xbTA-D.js";import"./useTransitionStatus-D7q-qPXt.js";import"./store-DKYcd1C5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BTqmrD4b.js";import"./useBaseUiId-CHsVR87L.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./useRender-DC6iiNmO.js";/* empty css                    */import"./Input-DfxYdzq3.js";import"./useSetFieldFocused-BLPJbTDe.js";import"./useValueChanged-DupmZjRG.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,pe={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
