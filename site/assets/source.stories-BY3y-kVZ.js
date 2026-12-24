import{h as d,H as h,j as s}from"./iframe-DHcDB0YW.js";import{S as v,a as w,b as g}from"./source-nEvEXPoK.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Da8AK_45.js";import"./hover-card-C_iPSMDh.js";/* empty css                 */import"./overlay-anchored-DriC98L4.js";import"./slot-DIzRze-N.js";import"./useRender-BJlFxVMz.js";import"./useRenderElement-DOmKKNlb.js";import"./TooltipProvider-B_4WuIfs.js";import"./ReactStore-Dguh_e7i.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CyKaMdPu.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D9xBgxJh.js";import"./with-selector-BcMimMEQ.js";import"./FloatingRootStore-BjwuT0jR.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./useAnimationFrame-C13GG-rO.js";import"./useOnMount-q0Dh6xEj.js";import"./useTimeout-2Sep51aK.js";import"./useTransitionStatus-MXwWujfm.js";import"./store-_iBGVssZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DHE9X3Xf.js";import"./useBaseUiId-CYJ716ff.js";import"./safePolygon-CP21T9_l.js";import"./useFocus-B2wLFbtG.js";import"./usePopupHandleStore-CK9vS8iT.js";import"./FloatingPortalLite-Ia80SNuw.js";import"./usePositioner-Dr3xMYiN.js";import"./DirectionContext-BsA0zXUG.js";import"./as-child-button-pBVSx_ve.js";import"./overlay-events-CRTom4RS.js";/* empty css                            */import"./PopoverPopup-DzxPUOg5.js";import"./useButton-DWp3Zw9Y.js";import"./useTriggerFocusGuards-DRhJBKhk.js";import"./useOpenInteractionType-CJJwLZKo.js";import"./useValueChanged-B_pZsCdI.js";import"./inertValue-jxQrE7sd.js";import"./useTriggerSwitchTransition-Dgyup_1x.js";import"./useAnchoredPopupScrollLock-BvRxezh5.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dv4ELNbK.js";import"./PreviewCardPopup-DUYPJ5P3.js";import"./use-group-length-DCUk0c6C.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
