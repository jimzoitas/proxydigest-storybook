import{h as d,H as h,j as s}from"./iframe-net_T0jR.js";import{S as v,a as w,b as g}from"./source-D1vTVTEW.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-ob1_9KxY.js";import"./hover-card-wR6dIB5c.js";/* empty css                 */import"./overlay-anchored-DDDoHrHp.js";import"./slot-DBqeVdGK.js";import"./useRender-Cb00mRMY.js";import"./useRenderElement-BKpEJYHh.js";import"./TooltipProvider-nlG-06dD.js";import"./ReactStore-CbHi_Cr3.js";import"./index-wTPs26Fs.js";import"./index-H0eOenwH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CffzR5Pa.js";import"./useIsoLayoutEffect-D9kI9QX9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DhkBlt-t.js";import"./with-selector-D_zzDilS.js";import"./FloatingRootStore-CbhWKFqI.js";import"./useOpenChangeComplete-CpDm3r58.js";import"./useAnimationFrame-DAcPO0BP.js";import"./useOnMount-NjcTu8LR.js";import"./useTimeout-DUF6Uu4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BdGDmEmg.js";import"./store-Crj55sJ1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BJVYUQQy.js";import"./useBaseUiId-aLskPbeq.js";import"./safePolygon-gVApHBD8.js";import"./useFocus-DeNrYLOS.js";import"./usePopupHandleStore-BbEN-HKw.js";import"./FloatingPortalLite-BI2HGBhS.js";import"./usePositioner-DezxryFt.js";import"./DirectionContext-BfVZfbn1.js";import"./as-child-button-6vnY1gvf.js";import"./overlay-events-DzZYNSJq.js";/* empty css                            */import"./PopoverPopup-DE7kn3ft.js";import"./useButton-uGD5l5DG.js";import"./useTriggerFocusGuards-Bpy1mPaE.js";import"./useOpenInteractionType-BAyHUGz1.js";import"./useValueChanged-Dk5VUn_I.js";import"./inertValue-6LvUQQqk.js";import"./useTriggerSwitchTransition-Rpazw7E7.js";import"./useAnchoredPopupScrollLock-BrF25YHd.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-puOnZfch.js";import"./PreviewCardPopup-DOc_9S-_.js";import"./use-group-length-DVW7SwSl.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const link = c.getByRole("link", {
      name: "Source 1"
    });
    await expect(link).toHaveAttribute("href", "https://example.com/local-source");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await userEvent.hover(link);
    await waitFor(() => expect(within(document.body).getByText("Illustrative source")).toBeVisible());
    await userEvent.unhover(link);
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: ""
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    showFavicon: true
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    title: "A longer source title that should be clamped in the preview",
    description: "An illustrative explanation. ".repeat(12)
  }
}`,...i.parameters?.docs?.source}}};const Ae=["Playground","DomainLabel","Favicon","LongSummary"];export{o as DomainLabel,r as Favicon,i as LongSummary,t as Playground,Ae as __namedExportsOrder,ke as default};
