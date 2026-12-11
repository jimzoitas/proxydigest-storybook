import{j as v}from"./iframe-D4Z_QVOC.js";import{T as f}from"./Typography-Cs2enovu.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-D29o5HVf.js";/* empty css                 */import"./overlay-anchored-9UAmzkEF.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-C_e7S_P8.js";import"./useRender-DYCvlQVo.js";import"./useRenderElement-DVXTYfHt.js";import"./TooltipProvider-pSsUf5wy.js";import"./ReactStore-zPf1nMn1.js";import"./index-CTjm8N94.js";import"./index-CF6xIeiT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CR-pBi9O.js";import"./useIsoLayoutEffect-ad5M-GzO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-COkd6Jbr.js";import"./with-selector-DdDHNCsu.js";import"./FloatingRootStore-Bl9MoNzA.js";import"./useOpenChangeComplete-DAApeOQq.js";import"./useAnimationFrame-BV_rAwTi.js";import"./useOnMount-BYwP8m6E.js";import"./useTimeout-BuYKcg7G.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQqR8Qdn.js";import"./store-BcLBnOlM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CnoJ6eq3.js";import"./useBaseUiId-CkWcwYAh.js";import"./safePolygon-Djl-6QE9.js";import"./useFocus-DyP9rj5w.js";import"./usePopupHandleStore--yVF43V-.js";import"./FloatingPortalLite-DjJq45Xc.js";import"./usePositioner-DPldLzcN.js";import"./DirectionContext-ffBhbEfr.js";import"./as-child-button-DA3gc127.js";import"./overlay-events-CbbQyqfI.js";/* empty css                            */import"./PopoverPopup-DVEPH3jd.js";import"./useButton-DoVOswW6.js";import"./useTriggerFocusGuards-D3f0zYbt.js";import"./useOpenInteractionType-Bwv102aH.js";import"./useValueChanged-B2lUPDPG.js";import"./inertValue-BZN1iA13.js";import"./useTriggerSwitchTransition-DZOPPchb.js";import"./useAnchoredPopupScrollLock-Bt6xfdnq.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-KOL5jl8e.js";import"./PreviewCardPopup-BgDK3F67.js";import"./use-group-length-uVb6ewd7.js";const{expect:b,userEvent:o,within:y}=__STORYBOOK_MODULE_TEST__;function T({tone:e,weight:h,as:t,...w}){const x={...w,tone:e==="variant"?void 0:e,weight:h==="variant"?void 0:h};return t==="span"?v.jsx(f,{...x,as:"span"}):v.jsx(f,{...x,as:"p"})}const Ct={title:"Components/Content/Typography",component:f,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["children","variant","tone","weight","as","tooltipIfTruncated"]},docs:{description:{component:"Proxy's text roles preserve their existing metrics: body 14px with relaxed lines, title 20px, subtitle 14px, and footnote 12px. Body-compact uses 14px/20px; caption uses 12px/16px. Section-title uses 18px/28px bold; body-large 16px/24px regular; title-compact 20px/28px semibold; detail 13.5px with relaxed lines. Both compact roles default to regular reading ink and regular weight. Variant keeps the role's ink and emphasis: footnote is muted; subtitle is semibold. Optional tone and weight change only ink or emphasis. Use as=span inside a control; all other roles remain paragraphs, not semantic headings. The host owns layout, wrapping and truncation. A truncation tooltip appears only when the actual text element overflows. See Typography.contract.json and Typography.md for anatomy, compatibility and usage."}}},args:{children:"Recipe summary",variant:"body",tone:"variant",weight:"variant",as:"p",tooltipIfTruncated:!1},argTypes:{children:{control:"text",name:"Text"},variant:{control:"inline-radio",options:["body","body-compact","title","subtitle","footnote","caption","section-title","body-large","title-compact","detail"]},tone:{control:"inline-radio",options:["variant","default","muted"],description:"Variant keeps the role's ink. Default explicitly selects regular reading ink, including on a footnote."},weight:{control:"inline-radio",options:["variant","medium","semibold"],description:"Variant keeps the role's emphasis. Medium and semibold preserve its font size and line height."},as:{control:"inline-radio",options:["p","span"]},tooltipIfTruncated:{control:"boolean"}},render:e=>v.jsx(T,{...e})},r={},a={args:{tone:"muted"}},n={args:{variant:"body-compact"}},i={args:{variant:"caption"}},s={args:{variant:"section-title"}},p={args:{variant:"body-large"}},c={args:{variant:"title-compact"}},m={args:{variant:"detail"}},l={args:{variant:"footnote",weight:"medium"}},d={args:{variant:"footnote",tone:"default"}},u={args:{as:"span",variant:"subtitle"}},g={args:{children:"A complete formulation summary",tooltipIfTruncated:!0},play:async({canvasElement:e})=>{const t=y(e).getByText("A complete formulation summary");Object.defineProperties(t,{scrollWidth:{configurable:!0,value:200},clientWidth:{configurable:!0,value:100}}),await o.hover(t),await b(await y(e.ownerDocument.body).findByRole("tooltip")).toHaveTextContent("A complete formulation summary"),await o.unhover(t),Object.defineProperties(t,{scrollWidth:{configurable:!0,value:100},clientWidth:{configurable:!0,value:100}}),await o.hover(t),await b(y(e.ownerDocument.body).queryByRole("tooltip")).not.toBeInTheDocument(),await o.unhover(t),Reflect.deleteProperty(t,"scrollWidth"),Reflect.deleteProperty(t,"clientWidth")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "muted"
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "body-compact"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "caption"
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "section-title"
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "body-large"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "title-compact"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "detail"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "footnote",
    weight: "medium"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "footnote",
    tone: "default"
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    as: "span",
    variant: "subtitle"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: "A complete formulation summary",
    tooltipIfTruncated: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const text = canvas.getByText("A complete formulation summary");
    // The story tests both branches without imposing host layout on Typography.
    Object.defineProperties(text, {
      scrollWidth: {
        configurable: true,
        value: 200
      },
      clientWidth: {
        configurable: true,
        value: 100
      }
    });
    await userEvent.hover(text);
    await expect(await within(canvasElement.ownerDocument.body).findByRole("tooltip")).toHaveTextContent("A complete formulation summary");
    await userEvent.unhover(text);
    Object.defineProperties(text, {
      scrollWidth: {
        configurable: true,
        value: 100
      },
      clientWidth: {
        configurable: true,
        value: 100
      }
    });
    await userEvent.hover(text);
    await expect(within(canvasElement.ownerDocument.body).queryByRole("tooltip")).not.toBeInTheDocument();
    await userEvent.unhover(text);
    Reflect.deleteProperty(text, "scrollWidth");
    Reflect.deleteProperty(text, "clientWidth");
  }
}`,...g.parameters?.docs?.source}}};const Et=["Playground","MutedBody","CompactBody","Caption","SectionTitle","LargeBody","CompactTitle","Detail","MediumFootnote","ReadingFootnote","InlineContent","TooltipOnlyWhenTruncated"];export{i as Caption,n as CompactBody,c as CompactTitle,m as Detail,u as InlineContent,p as LargeBody,l as MediumFootnote,a as MutedBody,r as Playground,d as ReadingFootnote,s as SectionTitle,g as TooltipOnlyWhenTruncated,Et as __namedExportsOrder,Ct as default};
