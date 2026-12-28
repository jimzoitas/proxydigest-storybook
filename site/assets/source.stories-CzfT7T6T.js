import{h as d,H as h,j as s}from"./iframe-CZYXov9P.js";import{S as v,a as w,b as g}from"./source-Cc1NvaY6.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Da8AK_45.js";import"./hover-card-BEpsqr6h.js";/* empty css                 */import"./overlay-anchored-BKXhZUfd.js";import"./slot-C7_yGlsc.js";import"./useRender-1UC7_SBj.js";import"./useRenderElement-C88YytSA.js";import"./TooltipProvider-BByk0VGs.js";import"./ReactStore-BWHBA7OI.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-_38d1tBM.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./useOnMount-BuCKk5Ka.js";import"./useTimeout-BnD7fZD4.js";import"./useTransitionStatus-RcdWyG8G.js";import"./store-BvO1PRRU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B4iSPVF9.js";import"./useBaseUiId-DTFqjkTF.js";import"./safePolygon-ByJ7R1Xh.js";import"./useFocus-1jSjBk2-.js";import"./usePopupHandleStore-CLJk3QDz.js";import"./FloatingPortalLite-BAEkAdJm.js";import"./usePositioner--z6Q7cwv.js";import"./DirectionContext-BrbNk4qZ.js";import"./as-child-button-C7if_8Wv.js";import"./overlay-events-hIRfM7SB.js";/* empty css                            */import"./PopoverPopup-3gx-C76S.js";import"./useButton-ZZa8EQIy.js";import"./useTriggerFocusGuards-B5U31Ak-.js";import"./useOpenInteractionType-hHOo9-ZX.js";import"./useValueChanged-uZgjJKwk.js";import"./inertValue-Cn4z4Yit.js";import"./useTriggerSwitchTransition-DemwJz7C.js";import"./useAnchoredPopupScrollLock-dpLGid5J.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DBOStxYi.js";import"./PreviewCardPopup-GlfisKHm.js";import"./use-group-length-ePeHNEGn.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
