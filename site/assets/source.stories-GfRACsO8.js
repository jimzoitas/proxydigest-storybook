import{h as d,H as h,j as s}from"./iframe-C0bvcu5-.js";import{S as v,a as w,b as g}from"./source-CQ2hzqFl.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-wITmVIrV.js";import"./hover-card-CHa93-wE.js";/* empty css                 */import"./overlay-anchored-DrHnP5pe.js";import"./slot-BkrYB7KU.js";import"./useRender-CUmWKEfo.js";import"./useRenderElement-C2gk2x9g.js";import"./TooltipProvider-Bqj1OQSz.js";import"./ReactStore-CKKiWn-K.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CrEA8qA-.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./useAnimationFrame-bVAcItaH.js";import"./useOnMount-DELtq7Qa.js";import"./useTimeout-CBUbJ5Vp.js";import"./useTransitionStatus-oLds7LT1.js";import"./store-BuwtRqYM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CsMKhEen.js";import"./useBaseUiId-CMEm2ptJ.js";import"./safePolygon-73KSv2aG.js";import"./useFocus-B34mLBJu.js";import"./usePopupHandleStore-BqUf0EJs.js";import"./FloatingPortalLite-BkQ6CMnB.js";import"./usePositioner-Dqz-Kduu.js";import"./DirectionContext-cKO4YBU6.js";import"./as-child-button-r1ewFOpt.js";import"./overlay-events-DMtksgIi.js";/* empty css                            */import"./PopoverPopup-D2AL_IPI.js";import"./useButton-DLSAiVHl.js";import"./useTriggerFocusGuards-CXeIj73Y.js";import"./useOpenInteractionType-e1f8aXsf.js";import"./useValueChanged-KnxDNrtE.js";import"./inertValue-BShNnttv.js";import"./useTriggerSwitchTransition-CSUh0uAH.js";import"./useAnchoredPopupScrollLock-DzGioaOr.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dt210IFC.js";import"./PreviewCardPopup-D3LiVj2B.js";import"./use-group-length-z0EL9b0t.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
