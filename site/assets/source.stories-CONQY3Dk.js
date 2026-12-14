import{h as d,H as h,j as s}from"./iframe-0dJlRYZZ.js";import{S as v,a as w,b as g}from"./source-ii7-4KmW.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Cin2B-GS.js";import"./hover-card-Vq9LEvPF.js";/* empty css                 */import"./overlay-anchored-CF8e8Fag.js";import"./slot-B3SIkUMr.js";import"./useRender-CR5RJLhi.js";import"./useRenderElement-CtfoaApe.js";import"./TooltipProvider-DFCcIL8q.js";import"./ReactStore-CQrjhIGv.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Crp4-T2R.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./useAnimationFrame-CmnxM63w.js";import"./useOnMount-C0VX5Oeu.js";import"./useTimeout-9B4iuANR.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CnMSzv5o.js";import"./store-DEZ7v_so.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./useBaseUiId-w07AeG6P.js";import"./safePolygon-DhbdgVEQ.js";import"./useFocus-D15sRn4d.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./FloatingPortalLite-C20-Omii.js";import"./usePositioner-DVoHLx5w.js";import"./DirectionContext-BLqdx_EC.js";import"./as-child-button-DT9ZGg5U.js";import"./overlay-events-CRfTX8N5.js";/* empty css                            */import"./PopoverPopup-wQLt2AC3.js";import"./useButton-BrDcSRri.js";import"./useTriggerFocusGuards-DKe4CezV.js";import"./useOpenInteractionType-BF_2Daej.js";import"./useValueChanged-CcyQFOIq.js";import"./inertValue-CcvJbnC8.js";import"./useTriggerSwitchTransition-BWQXb8SB.js";import"./useAnchoredPopupScrollLock-DnkG7W_m.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BcOlzUwA.js";import"./PreviewCardPopup-jKHlwRBj.js";import"./use-group-length-YL8oUfPm.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
