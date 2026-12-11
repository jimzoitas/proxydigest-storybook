import{h as d,H as h,j as s}from"./iframe-bx1BQzm6.js";import{S as v,a as w,b as g}from"./source-C8Xf-gEU.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-CN59OtHQ.js";import"./hover-card-DtI5BVgy.js";/* empty css                 */import"./overlay-anchored-CFYiJvZ4.js";import"./slot-BgchImPt.js";import"./useRender-DbXroS5Q.js";import"./useRenderElement-D0oljFZp.js";import"./TooltipProvider-i7HhfSF0.js";import"./ReactStore-I97tKfGM.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dnz53NAh.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DFRUqh6P.js";import"./with-selector-CO1OmYH1.js";import"./FloatingRootStore-BzpfVwP3.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./useOnMount-C6B4gTt3.js";import"./useTimeout-DYCiqA3v.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./store-Ccrvqmow.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CNz25wvN.js";import"./useBaseUiId-BMeNzec2.js";import"./safePolygon-Hv1GYpXL.js";import"./useFocus-BrKcoAfA.js";import"./usePopupHandleStore-D8RzqS7n.js";import"./FloatingPortalLite-WHowzOpj.js";import"./usePositioner-Cl9DveIb.js";import"./DirectionContext-DwXBHn6f.js";import"./as-child-button-BQ8ugrl1.js";import"./overlay-events-B1zGF0RD.js";/* empty css                            */import"./PopoverPopup-B3z2hW8M.js";import"./useButton-Ba9Czrrh.js";import"./useTriggerFocusGuards-B2e0VOxV.js";import"./useOpenInteractionType-DGlPU9KK.js";import"./useValueChanged-CQ-tgJpf.js";import"./inertValue-D3Nmoc8f.js";import"./useTriggerSwitchTransition-CXC6GTMa.js";import"./useAnchoredPopupScrollLock-D2Jret7B.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B_vIj8Yh.js";import"./PreviewCardPopup-BJBPlH-9.js";import"./use-group-length-DkPhMSn-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
