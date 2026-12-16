import{h as d,H as h,j as s}from"./iframe-DjsGA563.js";import{S as v,a as w,b as g}from"./source-DA0YVxve.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-DSEJjs7i.js";import"./hover-card-BAY5NNUs.js";/* empty css                 */import"./overlay-anchored-BJ_qJ_FL.js";import"./slot-CgQ1QYhL.js";import"./useRender-IyT20ebX.js";import"./useRenderElement-CdVmce1l.js";import"./TooltipProvider-DEV1e4xh.js";import"./ReactStore-BxmY4qQb.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ClmrBGL2.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useAnimationFrame-DvfagH1N.js";import"./useOnMount-C-5MPYQ6.js";import"./useTimeout-DK4S4qgE.js";import"./useTransitionStatus-VcGj0kkd.js";import"./store-CXPUS8cP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bf0fLaIa.js";import"./useBaseUiId-B-ujyHsJ.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./as-child-button-DgXSSX0T.js";import"./overlay-events-kYF8kb6a.js";/* empty css                            */import"./PopoverPopup-8ZOyEIVn.js";import"./useButton-BT7KrKch.js";import"./useTriggerFocusGuards-BB2VtD9X.js";import"./useOpenInteractionType-CwwnsyXj.js";import"./useValueChanged-B2pNf4dw.js";import"./inertValue-BEtH0wmu.js";import"./useTriggerSwitchTransition-B10UHU9a.js";import"./useAnchoredPopupScrollLock-D8F1gX--.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CS941tyq.js";import"./PreviewCardPopup-Bjfc7nfC.js";import"./use-group-length-DxNZYR4i.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
