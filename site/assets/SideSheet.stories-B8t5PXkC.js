import{j as e,r}from"./iframe-BrubTaL8.js";/* empty css                      */import{B}from"./button-CFUSI4Kq.js";import{I as N}from"./input-B9khj9Ry.js";import{S as w}from"./side-sheet-DgdhaiFD.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BSicZg6k.js";import"./useRender-QVDTRp8E.js";import"./useRenderElement-CeePj39s.js";import"./Indicator-Tg1aAKFA.js";import"./cn-a2cGjBH1.js";import"./Button-0Z12Q3xW.js";import"./useButton-BaD7nFHk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DLgwbxwD.js";import"./createLucideIcon-Bu2x5cpl.js";import"./field-presentation-d7YrYjj0.js";/* empty css                    *//* empty css                            */import"./numeric-defaults-DSEJjs7i.js";import"./sheet-BUH4-BxL.js";/* empty css                 */import"./overlay-dialog-Bh9qrRPC.js";import"./overlay-events-gxUIUOTz.js";import"./as-child-button-D4x-axm-.js";import"./AlertDialogTrigger-CGMy9Taq.js";import"./DialogTrigger-M5FS9Ydg.js";import"./useOpenInteractionType-D6RuaDa9.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DuJySYIr.js";import"./useOnMount-Btkzxq5S.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Ps-UWKrB.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./reason-parts-C9jRm6d3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./useValueAsRef-DbIyIU0g.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./useTransitionStatus-DEyCjyk1.js";import"./useValueChanged-BddzW3hZ.js";import"./store-DaWY83ZS.js";import"./useBaseUiId-HimflKzK.js";import"./composite-DrRmP47D.js";import"./inertValue-CUrIKAU6.js";import"./usePopupHandleStore-B_mji-eE.js";import"./DialogRoot-Bo4qmBn9.js";import"./x-BShuFO6g.js";import"./enums-Cq6SdZPR.js";import"./tooltip-core-CVv-XJoQ.js";import"./tooltip-C9G5RguV.js";import"./overlay-anchored-Cze_N25I.js";import"./TooltipProvider-91QuEQOr.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";import"./PopoverPopup-NlVIkbvN.js";import"./useTriggerFocusGuards-C6e1WF-a.js";import"./useTriggerSwitchTransition-D83xfk-p.js";import"./useAnchoredPopupScrollLock-DeJc0s-Y.js";import"./ToolbarRootContext-Crlr-Vub.js";import"./PreviewCardPopup-CTUpw3u4.js";import"./use-group-length-RMtMK-XH.js";import"./useTranslation-BtSfbbd6.js";import"./panel-left-tAYNFgGr.js";import"./square-pen-BIq7Mqsb.js";import"./external-link-D3mky3cI.js";const{expect:v,userEvent:s,waitFor:j,within:l}=__STORYBOOK_MODULE_TEST__;function F(t){const i=r.useId(),[a,n]=r.useState(t.open),[C,d]=r.useState(t.expanded??!1),[S,E]=r.useState("Oat drink"),[R,k]=r.useState("No changes saved.");return r.useEffect(()=>n(t.open),[t.open]),r.useEffect(()=>d(t.expanded??!1),[t.expanded]),e.jsxs("div",{className:"pf-story-regular-stack",children:[e.jsx(B,{onClick:()=>n(!0),children:"Open details sheet"}),e.jsx("p",{role:"status",className:"pf-story-note",children:R}),e.jsx(w,{...t,open:a,expanded:C,onOpenChange:o=>{n(o),t.onOpenChange?.(o)},onExpandedChange:o=>{d(o),t.onExpandedChange?.(o)},onExpandButtonClick:()=>{d(!C),t.onExpandButtonClick?.()},onCancel:()=>{n(!1),t.onCancel()},expandedContent:t.expandedContent&&e.jsxs("div",{className:"pf-story-side-sheet-panel-content",children:[e.jsx("h2",{className:"pf-story-heading-weight",children:"Related specifications"}),e.jsx("p",{className:"pf-story-note",children:"Expanded content belongs to the caller. Width and side are configured on SideSheet."}),e.jsx(B,{variant:"outline",onClick:()=>d(!1),children:"Close expanded panel"}),e.jsx(B,{variant:"outline",onClick:()=>n(!1),children:"Close entire sheet"})]}),children:e.jsxs("form",{id:`form_${t.formName}`,className:"pf-story-side-sheet-panel-body",onSubmit:o=>{o.preventDefault(),k(`Saved ${S}.`),n(!1)},children:[e.jsxs("label",{htmlFor:i,className:"pf-story-side-sheet-field",children:[e.jsx("span",{className:"pf-story-field-label",children:"Formula name"}),e.jsx(N,{id:i,value:S,onChange:o=>E(o.target.value)})]}),e.jsx("p",{className:"pf-story-note",children:"The footer submit button targets this form by its form_ prefix plus formName. A real host supplies its own body and handles cancellation."})]})})]})}const at={title:"Components/Overlays/Side Sheet",component:w,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Application sheet with a fixed base column, optional expandable panel, custom header/footer slots and externally associated form submission. open/onOpenChange belongs to the host. expanded/onExpandedChange can control the second panel; header expansion uses onExpandButtonClick while the footer requests expanded=true. The fixture connects both intentionally. Expanded panels may appear on either side, occupy the full body when hideBase=true, or retain a collapsed navigation strip. Pixel widths remain the existing public API. This overlay is best inspected in a standalone canvas at desktop and narrow widths."}}},args:{open:!1,expanded:!1,title:"Formula details",subtitle:"Draft",description:"Review and edit the formula metadata.",formName:"side-sheet-example",children:null,onCancel:()=>{},submitButtonText:"Save details",cancelButtonText:"Cancel",expandButtonText:"Show specifications",expandedContent:e.jsx("span",{children:"Enabled"}),baseMaxWidthPx:560,expandedMaxWidthPx:1e3,expandPanelWidthPx:440,expandedContentSide:"right",hideFooter:!1,hasDefaultActions:!0,showCloseButton:!0,hideCollapseButton:!0,hideBase:!1,disableExpandButton:!1,hideExpandButton:!1,disableSubmitButton:!1,disableCancelButton:!1},argTypes:{open:{control:"boolean"},expanded:{control:"boolean"},title:{control:"text"},subtitle:{control:"text"},description:{control:"text"},expandedContentSide:{control:"select",options:["left","right"]},contentInset:{control:"select",options:["default","flush"]},paneInset:{control:"select",options:["default","compact"],description:"Flush sheets use a 24px header and SideSheetPaneInset gutter by default. Compact aligns both at 16px. See Product examples / Feedback / Notes side sheet for the split reader."},baseMaxWidthPx:{control:{type:"number",min:280}},expandedMaxWidthPx:{control:"number"},expandPanelWidthPx:{control:{type:"number",min:200}},expandedContent:{control:!1},children:{control:!1},actionButtons:{control:!1},customHeader:{control:!1},customSubmitButton:{control:!1},collapsedBase:{control:!1},onOpenChange:{action:"open changed"},onExpandedChange:{action:"expanded changed"},onCancel:{action:"cancel"},onExpandButtonClick:{action:"header expansion"}},render:t=>e.jsx("div",{className:"pf-story-panel-content",children:e.jsx(F,{...t})})},p={},c={args:{expandedContent:void 0}},m={args:{expanded:!0,expandedContentSide:"left"}},u={args:{expanded:!0,hideBase:!0}},h={args:{expanded:!0,hideBase:!0,collapsedBase:e.jsx("span",{className:"pf-story-side-sheet-vertical-tab-label",children:"Formula list"})}},x={args:{hideFooter:!0,hideExpandButton:!0,description:"Footerless sheet shell; the host still owns the body interaction."}},f={args:{disableSubmitButton:!0,disableCancelButton:!0,disableExpandButton:!0,disableExpandButtonText:"Select a specification first"}},g={args:{customHeader:e.jsxs("div",{children:[e.jsx("strong",{children:"Formula workspace"}),e.jsx("p",{className:"pf-story-note",children:"Custom header slot"})]}),hasDefaultActions:!1,hideExpandButton:!0,stretchActionButtons:!0,actionButtons:e.jsxs("div",{className:"pf-story-side-sheet-header",children:[e.jsx("span",{className:"pf-story-side-sheet-header-label",children:"Draft changes"}),e.jsx(B,{type:"submit",form:"form_side-sheet-example",children:"Save custom action"})]})}},y={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog")),n=a.getByRole("textbox",{name:"Formula name"});await s.clear(n),await s.type(n,"Barley drink"),await s.click(a.getByRole("button",{name:"Save details"})),await j(()=>v(i.getByRole("status")).toHaveTextContent("Saved Barley drink."))}},b={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog"));await s.click(a.getAllByRole("button",{name:"Show specifications"})[0]),await v(a.getByRole("heading",{name:"Related specifications"})).toBeVisible(),await s.click(a.getByRole("button",{name:"Close expanded panel"})),await v(a.queryByRole("heading",{name:"Related specifications"})).toBeNull(),await s.click(a.getAllByRole("button",{name:"Close"})[0])}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    expandedContent: undefined
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    expandedContentSide: "left"
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true,
    collapsedBase: <span className="pf-story-side-sheet-vertical-tab-label">
        Formula list
      </span>
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    hideFooter: true,
    hideExpandButton: true,
    description: "Footerless sheet shell; the host still owns the body interaction."
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disableSubmitButton: true,
    disableCancelButton: true,
    disableExpandButton: true,
    disableExpandButtonText: "Select a specification first"
  }
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    customHeader: <div>
        <strong>Formula workspace</strong>
        <p className="pf-story-note">Custom header slot</p>
      </div>,
    hasDefaultActions: false,
    hideExpandButton: true,
    stretchActionButtons: true,
    actionButtons: <div className="pf-story-side-sheet-header">
        <span className="pf-story-side-sheet-header-label">Draft changes</span>
        <Button type="submit" form="form_side-sheet-example">
          Save custom action
        </Button>
      </div>
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open details sheet"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    const input = dialog.getByRole("textbox", {
      name: "Formula name"
    });
    await userEvent.clear(input);
    await userEvent.type(input, "Barley drink");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save details"
    }));
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Saved Barley drink."));
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open details sheet"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.click(dialog.getAllByRole("button", {
      name: "Show specifications"
    })[0]);
    await expect(dialog.getByRole("heading", {
      name: "Related specifications"
    })).toBeVisible();
    await userEvent.click(dialog.getByRole("button", {
      name: "Close expanded panel"
    }));
    await expect(dialog.queryByRole("heading", {
      name: "Related specifications"
    })).toBeNull();
    await userEvent.click(dialog.getAllByRole("button", {
      name: "Close"
    })[0]);
  }
}`,...b.parameters?.docs?.source}}};const nt=["Playground","BaseOnly","ExpandedOnLeft","ExpandedOnly","CollapsedNavigationStrip","Footerless","DisabledActions","CustomHeaderAndFooter","SubmitAssociatedForm","ExpandAndCollapse"];export{c as BaseOnly,h as CollapsedNavigationStrip,g as CustomHeaderAndFooter,f as DisabledActions,b as ExpandAndCollapse,m as ExpandedOnLeft,u as ExpandedOnly,x as Footerless,p as Playground,y as SubmitAssociatedForm,nt as __namedExportsOrder,at as default};
