import{h as d,H as h,j as s}from"./iframe-CCD7yW7m.js";import{S as v,a as w,b as g}from"./source-lfHZFxqI.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Da8AK_45.js";import"./hover-card-CrNkKqw7.js";/* empty css                 */import"./overlay-anchored-CYdPgTjg.js";import"./slot-1crwLoVa.js";import"./useRender-edJbQRi8.js";import"./useRenderElement-C6JOu2sW.js";import"./TooltipProvider-Bvh9Iq_D.js";import"./ReactStore-DLRXfLhv.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DLl43Bcy.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useOnMount-CESId2e0.js";import"./useTimeout-CaNRHT8j.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./store-DhkPVDBC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-wovJ5DUe.js";import"./useBaseUiId-CTilaqLr.js";import"./safePolygon-Clyw6i1p.js";import"./useFocus-jAIr8oeA.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./FloatingPortalLite-equ8SKcL.js";import"./usePositioner-C24Z4m0P.js";import"./DirectionContext-CdhVRKwb.js";import"./as-child-button-CPgnlxA6.js";import"./overlay-events-keLBN2t4.js";/* empty css                            */import"./PopoverPopup-DIDw3M-k.js";import"./useButton-OgavLgYL.js";import"./useTriggerFocusGuards-Bo8-_koC.js";import"./useOpenInteractionType-7aXP3oEi.js";import"./useValueChanged-Derkazf3.js";import"./inertValue-B61LVso7.js";import"./useTriggerSwitchTransition-DM6C0QQo.js";import"./useAnchoredPopupScrollLock-05ZaWAHO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwmsJEQW.js";import"./PreviewCardPopup-5XcLnhAw.js";import"./use-group-length-BLFH5KSC.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
