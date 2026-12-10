import{h as d,H as h,j as s}from"./iframe-D52HIzNA.js";import{S as v,a as w,b as g}from"./source-Bjg5h4rY.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-CmUSL4q5.js";import"./hover-card-DlbqGagF.js";/* empty css                 */import"./overlay-anchored-Bs34pb1Z.js";import"./slot-C5X5g4bu.js";import"./useRender-BznO1try.js";import"./useRenderElement-3P22fAui.js";import"./TooltipProvider-XEd42Q9R.js";import"./ReactStore-CGFEybf3.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BNGTHD7g.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./useAnimationFrame-CZqsNbwH.js";import"./useOnMount-rNbKPzy4.js";import"./useTimeout-BpXq7kct.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DcFHpfdx.js";import"./store-DPSiH-yg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DF-bMjg5.js";import"./useBaseUiId-BK4dNp5-.js";import"./safePolygon-BQYilgtJ.js";import"./useFocus-D1DV0HPM.js";import"./usePopupHandleStore-lKBAt78W.js";import"./FloatingPortalLite-DWDg53cc.js";import"./usePositioner-ChNBaPSy.js";import"./DirectionContext-DslVTnxo.js";import"./as-child-button-CsrearLv.js";import"./overlay-events-BlWWV7jY.js";/* empty css                            */import"./PopoverPopup-Cre_jtzB.js";import"./useButton-SXOSi1lZ.js";import"./useTriggerFocusGuards-13AOvvkg.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./useValueChanged-BdHyllZK.js";import"./inertValue-B5_nbqQ5.js";import"./useTriggerSwitchTransition-LkCmisKy.js";import"./useAnchoredPopupScrollLock-CN_cBgHJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DLugN4tM.js";import"./PreviewCardPopup-BvpX80ln.js";import"./use-group-length--kbu4hGF.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
