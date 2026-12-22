import{h as d,H as h,j as s}from"./iframe-6aJQYJQo.js";import{S as v,a as w,b as g}from"./source--9mAimhf.js";import"./preload-helper-PPVm8Dsz.js";import"./numeric-defaults-sbxQajHi.js";import"./hover-card-BZkuURbM.js";/* empty css                 */import"./overlay-anchored-BOyXTrbY.js";import"./slot-aMkFYSnS.js";import"./useRender-DliBtbqm.js";import"./useRenderElement-D7et4dL4.js";import"./TooltipProvider-B1V-ZB4z.js";import"./ReactStore-B2UhPhl0.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BhGAxPkM.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./FloatingRootStore-si7KNqLd.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./useAnimationFrame-irYD2pR_.js";import"./useOnMount-DDC98N_5.js";import"./useTimeout-B5lX-Yg8.js";import"./useTransitionStatus-jtUCUGUd.js";import"./store-Cx75Au8_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DDHfkRFG.js";import"./useBaseUiId-DPksKcA3.js";import"./safePolygon-DQXZAMnf.js";import"./useFocus-BCGfL4dg.js";import"./usePopupHandleStore-BOLiAcdV.js";import"./FloatingPortalLite-BBW5V3zU.js";import"./usePositioner-BjDsCLNo.js";import"./DirectionContext-Dc_f6m_M.js";import"./as-child-button-DAh54Jji.js";import"./overlay-events-CcaDVlGI.js";/* empty css                            */import"./PopoverPopup-DF1c07pt.js";import"./useButton-Bmx4PVjf.js";import"./useTriggerFocusGuards-ChZSF4DZ.js";import"./useOpenInteractionType-CO5m0zza.js";import"./useValueChanged-DHlkswCE.js";import"./inertValue-DqTmWVuO.js";import"./useTriggerSwitchTransition-tphvh3BZ.js";import"./useAnchoredPopupScrollLock-DrWMgmnv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D7b2Td1H.js";import"./PreviewCardPopup-C_IzyAml.js";import"./use-group-length-ZeNJhO60.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:n,userEvent:c,waitFor:x,within:m}=__STORYBOOK_MODULE_TEST__;function b({href:a,label:p,title:e,description:l,showFavicon:u}){return s.jsxs(v,{href:a,children:[s.jsx(w,{label:p||void 0,showFavicon:u}),s.jsx(g,{title:e,description:l})]})}const Te={title:"Components/ProxyAI/Source Preview",id:"components-ai-conversation-source-preview",component:b,tags:["autodocs"],args:{href:"https://example.com/local-source",label:"Source 1",title:"Illustrative source",description:"Local preview data supplied by the host.",showFavicon:!1},argTypes:{href:{control:"text"},label:{control:"text"},title:{control:"text"},description:{control:"text"},showFavicon:{control:"boolean"}},parameters:{msw:{handlers:[d.get("https://www.google.com/s2/favicons",()=>new h('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#64748b"/></svg>',{headers:{"Content-Type":"image/svg+xml"}}))]},docs:{description:{component:"Source supplies href/domain context; SourceTrigger accepts label, showFavicon and className; SourceContent accepts title, description and className. Actual anchors open the supplied URL in a new tab with noopener/noreferrer. Hover reveals the preview; keyboard focus preserves link access. Trigger favicon waits 400ms for a stable URL; content always requests a favicon, replaced by a local MSW image in this story. Hosts must supply trustworthy URLs/content; the component does not verify source claims. This composed hover preview is distinct from the simpler Source Citation family."}}}},t={play:async({canvasElement:a})=>{const e=m(a).getByRole("link",{name:"Source 1"});await n(e).toHaveAttribute("href","https://example.com/local-source"),await n(e).toHaveAttribute("rel","noopener noreferrer"),await c.hover(e),await x(()=>n(m(document.body).getByText("Illustrative source")).toBeVisible()),await c.unhover(e)}},o={args:{label:""}},r={args:{showFavicon:!0}},i={args:{title:"A longer source title that should be clamped in the preview",description:"An illustrative explanation. ".repeat(12)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
