import{j as i}from"./iframe-C0bvcu5-.js";import{D as n}from"./detail-workspace-split-D8rUOUQP.js";import{T as p}from"./text-DUzByTmq.js";import{I as m}from"./input-BsNoB-3c.js";import"./preload-helper-PPVm8Dsz.js";import"./resizable-BBpMKYdG.js";import"./react-resizable-panels.browser-Y7WTdkC0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-D4Yt8M9W.js";import"./createLucideIcon-DMzETc0P.js";import"./tooltip-xgjbSIr8.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bqj1OQSz.js";import"./ReactStore-CKKiWn-K.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CrEA8qA-.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useRenderElement-C2gk2x9g.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./useAnimationFrame-bVAcItaH.js";import"./useOnMount-DELtq7Qa.js";import"./useTimeout-CBUbJ5Vp.js";import"./useTransitionStatus-oLds7LT1.js";import"./store-BuwtRqYM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CsMKhEen.js";import"./useBaseUiId-CMEm2ptJ.js";import"./safePolygon-73KSv2aG.js";import"./useFocus-B34mLBJu.js";import"./usePopupHandleStore-BqUf0EJs.js";import"./FloatingPortalLite-BkQ6CMnB.js";import"./usePositioner-Dqz-Kduu.js";import"./DirectionContext-cKO4YBU6.js";import"./useRender-CUmWKEfo.js";/* empty css                    */import"./Input-DbdvMJy6.js";import"./useSetFieldFocused-B0xvmruU.js";import"./useValueChanged-KnxDNrtE.js";const{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/Layouts/DetailWorkspaceSplit",component:n,args:{label:"Recipe and processing",resizeLabel:"Resize the recipe and processing regions",primary:i.jsx(m,{"aria-label":"Recipe draft",defaultValue:"Oat flakes"}),secondary:i.jsx(p,{children:"Combine the ingredients."})},argTypes:{density:{control:"inline-radio",options:["standard","dense"]}}},t={},r={args:{density:"dense"}},o={args:{density:"dense"},decorators:[e=>i.jsx("div",{className:"pf-detail-split-story-narrow",children:i.jsx(e,{})})],play:async({canvasElement:e})=>{const a=c(e);await s(a.getByLabelText("Recipe draft")).toBeVisible(),await s(a.getByText("Combine the ingredients.")).toBeVisible(),e.getBoundingClientRect().width>0&&await s(a.queryByRole("separator")).not.toBeInTheDocument()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
