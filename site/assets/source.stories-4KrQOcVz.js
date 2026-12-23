import{h as d,H as h,j as s}from"./iframe-CI-6tmy7.js";import{S as v,a as w,b as g}from"./source-DBCMKF7n.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Da8AK_45.js";import"./hover-card-DIYa3JCJ.js";/* empty css                 */import"./overlay-anchored-DdnUuta6.js";import"./slot-rDh10kAs.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-P3LH08wZ.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./useTimeout-BOmxoF2O.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEe__0RY.js";import"./useBaseUiId-JGpKzFHW.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";import"./as-child-button-ezpW-KAG.js";import"./overlay-events-XUxaImlh.js";/* empty css                            */import"./PopoverPopup-UFOU-4wa.js";import"./useButton-Ryu_4Gie.js";import"./useTriggerFocusGuards-DV55Lk0j.js";import"./useOpenInteractionType-DO7rUzhQ.js";import"./useValueChanged-DiHdu5Cc.js";import"./inertValue-CkrmCX4h.js";import"./useTriggerSwitchTransition-BIUIJzc5.js";import"./useAnchoredPopupScrollLock-CafLc3Xi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ztlkMoof.js";import"./PreviewCardPopup-DPJzxsXJ.js";import"./use-group-length-FIqRZQxp.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const ke=["Playground","DomainLabel","Favicon","LongSummary"];export{o as DomainLabel,r as Favicon,i as LongSummary,t as Playground,ke as __namedExportsOrder,Te as default};
