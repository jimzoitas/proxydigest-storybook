import{h as d,H as h,j as s}from"./iframe-YRJxU8gE.js";import{S as v,a as w,b as g}from"./source-LKanrRJt.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-BpAJhb5R.js";import"./hover-card-DgKQzH_y.js";/* empty css                 */import"./overlay-anchored-DnXB_V4b.js";import"./slot-DtmaXrlL.js";import"./useRender-ikfuXbbN.js";import"./useRenderElement-8x492T6t.js";import"./TooltipProvider-DKEq80UU.js";import"./ReactStore-CiILFgse.js";import"./index-Bh0OBY3s.js";import"./index-BFMQHWxK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BGAujQ2W.js";import"./useIsoLayoutEffect-3X58sVaN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-isb9BvqI.js";import"./with-selector-1DJS1frk.js";import"./FloatingRootStore-DoaIuyfV.js";import"./useOpenChangeComplete-DnKfY1Fm.js";import"./useAnimationFrame-DKCi3T6l.js";import"./useOnMount-BA8t-rR3.js";import"./useTimeout-Ch4rWnmE.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BeSikODy.js";import"./store-D8DgEj8z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DXpVHNFz.js";import"./useBaseUiId-CGamgoMf.js";import"./safePolygon-nbKLEQug.js";import"./useFocus-5y4jY71O.js";import"./usePopupHandleStore-7EvS5vHM.js";import"./FloatingPortalLite-Y8_m7b6z.js";import"./usePositioner-BDd1D-8V.js";import"./DirectionContext-C4nlndpE.js";import"./as-child-button-BR2_nTZ4.js";import"./overlay-events-CtWjuC1Y.js";/* empty css                            */import"./PopoverPopup-mBmEPs_t.js";import"./useButton-C63-WLYP.js";import"./useTriggerFocusGuards-C3eOzYM4.js";import"./useOpenInteractionType-Cs0zO_43.js";import"./useValueChanged-D7W9NKSl.js";import"./inertValue-DaQszY9P.js";import"./useTriggerSwitchTransition-mJjOrkWM.js";import"./useAnchoredPopupScrollLock-DVoiAo9Y.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BNz_zaBE.js";import"./PreviewCardPopup-BymAwNdj.js";import"./use-group-length-Bi9jPKdC.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
