import{h as d,H as h,j as s}from"./iframe-DWzZ4I_g.js";import{S as v,a as w,b as g}from"./source-DEEsin1h.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-CEb0hA8-.js";import"./hover-card-D6B1KNtb.js";/* empty css                 */import"./overlay-anchored-8ciU4h8B.js";import"./slot-W4QxEDXz.js";import"./useRender-pG1sNiad.js";import"./useRenderElement-CHssZ2En.js";import"./TooltipProvider-BWu2iA2F.js";import"./ReactStore-D5ukkYcX.js";import"./index-B8l6i4nw.js";import"./index-BbXN1S5i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CXrP1_x9.js";import"./useIsoLayoutEffect-CoQc9rfd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-dOdDJJNW.js";import"./with-selector-CCLe-CIc.js";import"./FloatingRootStore-DurlPAH5.js";import"./useOpenChangeComplete-Ccz5k5lT.js";import"./useAnimationFrame-C_uysv3Z.js";import"./useOnMount-CSpail8G.js";import"./useTimeout-Dr-4oG-R.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Br2JpFie.js";import"./store-Ca-V9kQ6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DCYdItJS.js";import"./useBaseUiId-RPHXpUwV.js";import"./safePolygon-BU6UkT5k.js";import"./useFocus-BM5hH9cF.js";import"./usePopupHandleStore-D6_Egb_U.js";import"./FloatingPortalLite-DrDnFiPR.js";import"./usePositioner-BthHHN11.js";import"./DirectionContext-BWvz-n7d.js";import"./as-child-button-Blq2IMKj.js";import"./overlay-events-J04xcsQD.js";/* empty css                            */import"./PopoverPopup-PsiflOlu.js";import"./useButton-C6I8kZEB.js";import"./useTriggerFocusGuards-CejmMIGA.js";import"./useOpenInteractionType-HHkTeU8D.js";import"./useValueChanged-CIb7zEIN.js";import"./inertValue-Cf0V5q71.js";import"./useTriggerSwitchTransition-d0IH0ie_.js";import"./useAnchoredPopupScrollLock-DHR-MS6M.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-MfiueBjo.js";import"./PreviewCardPopup-BMybDERi.js";import"./use-group-length-BiEUo0iL.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
