import{h as d,H as h,j as s}from"./iframe-Dmyngb4V.js";import{S as v,a as w,b as g}from"./source-V0F9AkX1.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-BBH2NAi5.js";import"./hover-card-5NmVbRA7.js";/* empty css                 */import"./overlay-anchored-Dv9reLCi.js";import"./slot-BBu7yhpm.js";import"./useRender-ahbmlYll.js";import"./useRenderElement-B1YAQvgS.js";import"./TooltipProvider-CGjAFkxb.js";import"./ReactStore-LDacODwM.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Du4czrXG.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./useAnimationFrame-B5uLvDAm.js";import"./useOnMount-BpUexqoz.js";import"./useTimeout-XQb_tROR.js";import"./useTransitionStatus-scB9qa2X.js";import"./store-DFRJqBcJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CUrVVf3V.js";import"./useBaseUiId-1t8gcawr.js";import"./safePolygon-CfyvACTU.js";import"./useFocus-BMCLtAJE.js";import"./usePopupHandleStore-Bte6ha46.js";import"./FloatingPortalLite-CoC1YkYs.js";import"./usePositioner-DU6me53k.js";import"./DirectionContext-DtFFlKuG.js";import"./as-child-button-CSkEu_NV.js";import"./overlay-events-BuSfbj35.js";/* empty css                            */import"./PopoverPopup-DGGylR9F.js";import"./useButton-QOnxzq6X.js";import"./useTriggerFocusGuards-Nt9opNXS.js";import"./useOpenInteractionType-C1_ULxCe.js";import"./useValueChanged-Bya6pv8p.js";import"./inertValue-C659g-sp.js";import"./useTriggerSwitchTransition-CFZ7ycwa.js";import"./useAnchoredPopupScrollLock-pbc0ZIcH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CgTmpuEl.js";import"./PreviewCardPopup-BoS95jPy.js";import"./use-group-length-72WJilOj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
