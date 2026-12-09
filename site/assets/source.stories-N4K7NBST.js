import{h as d,H as h,j as s}from"./iframe-CwKsx64y.js";import{S as v,a as w,b as g}from"./source-Cm93IL0f.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-CmUSL4q5.js";import"./hover-card-ArBI4mJH.js";/* empty css                 */import"./overlay-anchored-CJAR4mIg.js";import"./slot-_hv4aKZj.js";import"./useRender-Cr-6g2QJ.js";import"./useRenderElement-Bstbozfz.js";import"./TooltipProvider-DgrUl3Z8.js";import"./ReactStore-DE7lhNKd.js";import"./index-DedrH4ys.js";import"./index-C1DJuw5w.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D0Ntihjt.js";import"./useIsoLayoutEffect-KSVoQ7Kp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ppQT70Lx.js";import"./with-selector-DkI5xee5.js";import"./FloatingRootStore-BhjqHnbV.js";import"./useOpenChangeComplete-CZmcr7RL.js";import"./useAnimationFrame-CCIiBDtn.js";import"./useOnMount-Ba2wL_GR.js";import"./useTimeout-U5-re5ej.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DNM4X1Rg.js";import"./store-DkYLJM4R.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-9myIEZ3J.js";import"./useBaseUiId-B8OyEu17.js";import"./safePolygon-CoKJXpFj.js";import"./useFocus-B4IxmGdy.js";import"./usePopupHandleStore-CGcG_KNQ.js";import"./FloatingPortalLite-BMNYaj3g.js";import"./usePositioner-DdprKFAL.js";import"./DirectionContext-4vBecbXd.js";import"./as-child-button-Br02My1H.js";import"./overlay-events-YGUuXG6V.js";/* empty css                            */import"./PopoverPopup-DMDK50zG.js";import"./useButton-BmKKevu_.js";import"./useTriggerFocusGuards-DzSTh5PB.js";import"./useOpenInteractionType-C4nMd2u9.js";import"./useValueChanged-BScBcr0b.js";import"./inertValue-NbM98Bag.js";import"./useTriggerSwitchTransition-Bx6gtYb8.js";import"./useAnchoredPopupScrollLock-CsPPKWOu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZxB5moY.js";import"./PreviewCardPopup-CJHrD1L0.js";import"./use-group-length-Bb7x8bvs.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const ke={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
