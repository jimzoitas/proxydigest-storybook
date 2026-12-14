import{h as d,H as h,j as s}from"./iframe-BaLKXTVZ.js";import{S as v,a as w,b as g}from"./source-B3sk49Hj.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Cin2B-GS.js";import"./hover-card-CSgh5wrk.js";/* empty css                 */import"./overlay-anchored-BtgyVylC.js";import"./slot-Bs3gdIOy.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";import"./TooltipProvider-DG4KLwwF.js";import"./ReactStore-usIxXWEr.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C-b8wyME.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DKOM7p2G.js";import"./with-selector-ClWjYI3R.js";import"./FloatingRootStore-gPLiuk2V.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./useAnimationFrame-B_VK79Jr.js";import"./useOnMount-CcAT8FYF.js";import"./useTimeout-Cl7n1FGb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./store-D-ey7KI0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-LzBOYc3a.js";import"./useBaseUiId-CDQFHEGJ.js";import"./safePolygon-Ddrgy5sc.js";import"./useFocus-BYFBkbqC.js";import"./usePopupHandleStore-_vXMp92a.js";import"./FloatingPortalLite-CqBjlaBj.js";import"./usePositioner-cskJTQPz.js";import"./DirectionContext-DtHgm1Oz.js";import"./as-child-button-BRaJkXM5.js";import"./overlay-events-BmoaQhMf.js";/* empty css                            */import"./PopoverPopup-CyxHzk18.js";import"./useButton-4nJwHHGe.js";import"./useTriggerFocusGuards-1FE1DkFb.js";import"./useOpenInteractionType-r5bWtnQh.js";import"./useValueChanged-DBQCBTJI.js";import"./inertValue-NJw3_b3K.js";import"./useTriggerSwitchTransition-WZ8_fuAX.js";import"./useAnchoredPopupScrollLock-FFng4Ity.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BlWZcWLR.js";import"./PreviewCardPopup-ZMVC2bTf.js";import"./use-group-length-BSKxsxdC.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
