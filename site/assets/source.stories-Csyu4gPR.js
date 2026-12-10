import{h as d,H as h,j as s}from"./iframe-B8jzEEzP.js";import{S as v,a as w,b as g}from"./source-B53b-bBw.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-CEb0hA8-.js";import"./hover-card-Bq8dtin3.js";/* empty css                 */import"./overlay-anchored-DAbBL36S.js";import"./slot-CZWqqHyL.js";import"./useRender-Bo8AHMLe.js";import"./useRenderElement-QMcY6A5A.js";import"./TooltipProvider-B0UlEd7j.js";import"./ReactStore-DLIC2IOd.js";import"./index-CejId_kJ.js";import"./index-CIWUis4P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9JTGsHr.js";import"./useIsoLayoutEffect-DP8rCvI3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BBcmYiMU.js";import"./with-selector-BUXQ-0EO.js";import"./FloatingRootStore-C6vwVA4m.js";import"./useOpenChangeComplete-D2qjDoOM.js";import"./useAnimationFrame-B8YxL7sD.js";import"./useOnMount-DvFn4yYb.js";import"./useTimeout-By9DTCiv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DmmDBWVP.js";import"./store-BSVduPqv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DgNcL15k.js";import"./useBaseUiId-vfe6kHmP.js";import"./safePolygon-DW7PA3e6.js";import"./useFocus-BNPKCXtV.js";import"./usePopupHandleStore-DMuh8Uu0.js";import"./FloatingPortalLite-Do2padwe.js";import"./usePositioner-C28iCmjI.js";import"./DirectionContext-CBrjYQSS.js";import"./as-child-button-CoyLrjhz.js";import"./overlay-events-Dvn6vDU7.js";/* empty css                            */import"./PopoverPopup-l5W85JbO.js";import"./useButton-CIQIUuJy.js";import"./useTriggerFocusGuards-DK1UZUY0.js";import"./useOpenInteractionType-DVTXAM-X.js";import"./useValueChanged-h-cXGPMK.js";import"./inertValue-PvHm3CxS.js";import"./useTriggerSwitchTransition-DTVdKJYb.js";import"./useAnchoredPopupScrollLock-C_ScIf-_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-EK8DYDBW.js";import"./PreviewCardPopup-BrlknvXR.js";import"./use-group-length-vxG9nSw0.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
