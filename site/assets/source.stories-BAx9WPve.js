import{h as d,H as h,j as s}from"./iframe-DQpqE2pS.js";import{S as v,a as w,b as g}from"./source-CPL8K2I2.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-C8oNDY07.js";import"./hover-card-CfFFZuH3.js";/* empty css                 */import"./overlay-anchored-hlXBv8EH.js";import"./slot-Ce4_MghQ.js";import"./useRender-DrB68xjM.js";import"./useRenderElement-HJJlASpx.js";import"./TooltipProvider-zBB1wf29.js";import"./ReactStore-eQDRcgU1.js";import"./index-274SXzC4.js";import"./index-BuxRfbHs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BgEWQaqm.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CnKBI8rt.js";import"./with-selector-B4oTYoCS.js";import"./FloatingRootStore-D3P0DKFN.js";import"./useOpenChangeComplete-Dm6076-A.js";import"./useAnimationFrame-93VAhs9T.js";import"./useOnMount-C1dheb-X.js";import"./useTimeout-Ds-KvK0t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-8RXFzGdB.js";import"./store-CZWxX8Zw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ByjLnbNl.js";import"./useBaseUiId-ClTkTujT.js";import"./safePolygon-BJse-13c.js";import"./useFocus-B-8iweQT.js";import"./usePopupHandleStore-D6OJ0KW8.js";import"./FloatingPortalLite-Dgczfe68.js";import"./usePositioner-C-cMwdD_.js";import"./DirectionContext-BZi2DdLR.js";import"./as-child-button-DByE8aJm.js";import"./overlay-events-BO0t6IPQ.js";/* empty css                            */import"./PopoverPopup-CYy9b8Ro.js";import"./useButton-Cp-qhn6C.js";import"./useTriggerFocusGuards-BCrsQgrd.js";import"./useOpenInteractionType-D45EnSKN.js";import"./useValueChanged-CMmeT5W5.js";import"./inertValue-CrfpI9rZ.js";import"./useTriggerSwitchTransition-BFgKihV9.js";import"./useAnchoredPopupScrollLock-CcTuHaQj.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dj0ViijW.js";import"./PreviewCardPopup-DQpugWIX.js";import"./use-group-length-DbdomeFm.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
