import{h as d,H as h,j as s}from"./iframe-D7ecLITh.js";import{S as v,a as w,b as g}from"./source-MvJgKR3j.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-Da8AK_45.js";import"./hover-card-a_visDtO.js";/* empty css                 */import"./overlay-anchored-CLLAL9SY.js";import"./slot-Ci8D48Q5.js";import"./useRender-BZL4CTuo.js";import"./useRenderElement-COqxEoAy.js";import"./TooltipProvider-CWfLPgti.js";import"./ReactStore-BQ0XEPwH.js";import"./index-HZJ1lKLR.js";import"./index-CA8a-HDo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CsFx4ohV.js";import"./useIsoLayoutEffect-pwCGSsOl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D8Znl3ct.js";import"./with-selector-DNWrYQQx.js";import"./FloatingRootStore-CnbWzaiy.js";import"./useOpenChangeComplete-TnWe1FSH.js";import"./useAnimationFrame-B-M0PJfd.js";import"./useOnMount-CcLGciUo.js";import"./useTimeout-Dq9HftfN.js";import"./useTransitionStatus-BofVJ6XF.js";import"./store-D-zqDfcA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DWyCF8tY.js";import"./useBaseUiId-D-slDWIh.js";import"./safePolygon-aIh6xfKH.js";import"./useFocus-EQY2KGGp.js";import"./usePopupHandleStore-BLPsp8lS.js";import"./FloatingPortalLite-DKTMJOe4.js";import"./usePositioner-BS3FXfxb.js";import"./DirectionContext-LABnY9jb.js";import"./as-child-button-CFWs_7pj.js";import"./overlay-events-C-Rd-Jqs.js";/* empty css                            */import"./PopoverPopup-CRt0gqSN.js";import"./useButton-CRZ_FgHV.js";import"./useTriggerFocusGuards-zzyteOEF.js";import"./useOpenInteractionType-BpFlbutO.js";import"./useValueChanged-OFY3pa5G.js";import"./inertValue-BIqI39ot.js";import"./useTriggerSwitchTransition-B6yj-HC3.js";import"./useAnchoredPopupScrollLock-CqQsNn6L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BnxHT6_I.js";import"./PreviewCardPopup-DG3CVvsf.js";import"./use-group-length-Hha8zmSx.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
