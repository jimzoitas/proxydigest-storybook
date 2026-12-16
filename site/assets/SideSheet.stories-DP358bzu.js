import{j as e,r}from"./iframe-Cq0FzqGP.js";/* empty css                      */import{B}from"./button-C4YMe27S.js";import{I as N}from"./input-Cero1-Z-.js";import{S as w}from"./side-sheet-1xIJtmCe.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BNyB-jIO.js";import"./useRender-yz0QPwAv.js";import"./useRenderElement-CPc6_VJv.js";import"./Indicator-BDhGfWfb.js";import"./cn-a2cGjBH1.js";import"./Button-CzN5Yx34.js";import"./useButton-BRGtowih.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BFnZUhsr.js";import"./createLucideIcon-CPHZC6SH.js";import"./field-presentation-DgIdMfUE.js";/* empty css                    *//* empty css                            */import"./numeric-defaults-Vreoz46H.js";import"./sheet-DzW6TaLG.js";/* empty css                 */import"./overlay-dialog-k_l4zSN2.js";import"./overlay-events-BDWZBAbS.js";import"./as-child-button-B1uafFfH.js";import"./AlertDialogTrigger-C6IQ8Q8A.js";import"./DialogTrigger-lWVDRFWx.js";import"./useOpenInteractionType-DEVhWPCu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-4ELH1jn1.js";import"./useOnMount-DJ79A94A.js";import"./useAnimationFrame-B4vwVrUK.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-O1aeXhln.js";import"./index-DyMwBoYK.js";import"./index-8IVUTq3J.js";import"./reason-parts--n9IShq8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-sTxiHb9N.js";import"./with-selector-C-CUhB3S.js";import"./useValueAsRef-hTvDnzf6.js";import"./FloatingRootStore-CQ_Pa8k2.js";import"./useOpenChangeComplete-7y5DLATX.js";import"./useTransitionStatus-ByQ7zztp.js";import"./useValueChanged-0OV5UAxp.js";import"./store-CaH_fJBa.js";import"./useBaseUiId-PS4GeQJ1.js";import"./composite-DrRmP47D.js";import"./inertValue-CLjrn2Cg.js";import"./usePopupHandleStore-CeGdPG9Y.js";import"./DialogRoot-Dunk9pZW.js";import"./x-CTBRgeJv.js";import"./enums-DXCncC1O.js";import"./tooltip-core-CtJdUV7-.js";import"./tooltip-B0uxSRw6.js";import"./overlay-anchored-B5HD0wYN.js";import"./TooltipProvider-RqEpg4dk.js";import"./safePolygon-9Of2eB8S.js";import"./useFocus-BIqLJ8Jz.js";import"./FloatingPortalLite-DycuOaRi.js";import"./usePositioner-DvVwYtcf.js";import"./DirectionContext-BrHa6tvj.js";import"./PopoverPopup-BxT9gZG7.js";import"./useTriggerFocusGuards-UGjgiXo7.js";import"./useTriggerSwitchTransition-Cn7-Uv4v.js";import"./useAnchoredPopupScrollLock-BaqyOZ-S.js";import"./ToolbarRootContext-BmfC3WDZ.js";import"./PreviewCardPopup-BtqkJ48M.js";import"./use-group-length-Be3Tzbb9.js";import"./useTranslation-CYn3fQ0u.js";import"./panel-left-Cs6ok9HM.js";import"./square-pen-CHgO8G3d.js";import"./external-link-BxXD62kj.js";const{expect:v,userEvent:s,waitFor:j,within:l}=__STORYBOOK_MODULE_TEST__;function F(t){const i=r.useId(),[a,n]=r.useState(t.open),[C,d]=r.useState(t.expanded??!1),[S,E]=r.useState("Oat drink"),[R,k]=r.useState("No changes saved.");return r.useEffect(()=>n(t.open),[t.open]),r.useEffect(()=>d(t.expanded??!1),[t.expanded]),e.jsxs("div",{className:"pf-story-regular-stack",children:[e.jsx(B,{onClick:()=>n(!0),children:"Open details sheet"}),e.jsx("p",{role:"status",className:"pf-story-note",children:R}),e.jsx(w,{...t,open:a,expanded:C,onOpenChange:o=>{n(o),t.onOpenChange?.(o)},onExpandedChange:o=>{d(o),t.onExpandedChange?.(o)},onExpandButtonClick:()=>{d(!C),t.onExpandButtonClick?.()},onCancel:()=>{n(!1),t.onCancel()},expandedContent:t.expandedContent&&e.jsxs("div",{className:"pf-story-side-sheet-panel-content",children:[e.jsx("h2",{className:"pf-story-heading-weight",children:"Related specifications"}),e.jsx("p",{className:"pf-story-note",children:"Expanded content belongs to the caller. Width and side are configured on SideSheet."}),e.jsx(B,{variant:"outline",onClick:()=>d(!1),children:"Close expanded panel"}),e.jsx(B,{variant:"outline",onClick:()=>n(!1),children:"Close entire sheet"})]}),children:e.jsxs("form",{id:`form_${t.formName}`,className:"pf-story-side-sheet-panel-body",onSubmit:o=>{o.preventDefault(),k(`Saved ${S}.`),n(!1)},children:[e.jsxs("label",{htmlFor:i,className:"pf-story-side-sheet-field",children:[e.jsx("span",{className:"pf-story-field-label",children:"Formula name"}),e.jsx(N,{id:i,value:S,onChange:o=>E(o.target.value)})]}),e.jsx("p",{className:"pf-story-note",children:"The footer submit button targets this form by its form_ prefix plus formName. A real host supplies its own body and handles cancellation."})]})})]})}const at={title:"Components/Overlays/Side Sheet",component:w,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Application sheet with a fixed base column, optional expandable panel, custom header/footer slots and externally associated form submission. open/onOpenChange belongs to the host. expanded/onExpandedChange can control the second panel; header expansion uses onExpandButtonClick while the footer requests expanded=true. The fixture connects both intentionally. Expanded panels may appear on either side, occupy the full body when hideBase=true, or retain a collapsed navigation strip. Pixel widths remain the existing public API. This overlay is best inspected in a standalone canvas at desktop and narrow widths."}}},args:{open:!1,expanded:!1,title:"Formula details",subtitle:"Draft",description:"Review and edit the formula metadata.",formName:"side-sheet-example",children:null,onCancel:()=>{},submitButtonText:"Save details",cancelButtonText:"Cancel",expandButtonText:"Show specifications",expandedContent:e.jsx("span",{children:"Enabled"}),baseMaxWidthPx:560,expandedMaxWidthPx:1e3,expandPanelWidthPx:440,expandedContentSide:"right",hideFooter:!1,hasDefaultActions:!0,showCloseButton:!0,hideCollapseButton:!0,hideBase:!1,disableExpandButton:!1,hideExpandButton:!1,disableSubmitButton:!1,disableCancelButton:!1},argTypes:{open:{control:"boolean"},expanded:{control:"boolean"},title:{control:"text"},subtitle:{control:"text"},description:{control:"text"},expandedContentSide:{control:"select",options:["left","right"]},contentInset:{control:"select",options:["default","flush"]},paneInset:{control:"select",options:["default","compact"],description:"Flush sheets use a 24px header and SideSheetPaneInset gutter by default. Compact aligns both at 16px. See Product examples / Feedback / Notes side sheet for the split reader."},baseMaxWidthPx:{control:{type:"number",min:280}},expandedMaxWidthPx:{control:"number"},expandPanelWidthPx:{control:{type:"number",min:200}},expandedContent:{control:!1},children:{control:!1},actionButtons:{control:!1},customHeader:{control:!1},customSubmitButton:{control:!1},collapsedBase:{control:!1},onOpenChange:{action:"open changed"},onExpandedChange:{action:"expanded changed"},onCancel:{action:"cancel"},onExpandButtonClick:{action:"header expansion"}},render:t=>e.jsx("div",{className:"pf-story-panel-content",children:e.jsx(F,{...t})})},p={},c={args:{expandedContent:void 0}},m={args:{expanded:!0,expandedContentSide:"left"}},u={args:{expanded:!0,hideBase:!0}},h={args:{expanded:!0,hideBase:!0,collapsedBase:e.jsx("span",{className:"pf-story-side-sheet-vertical-tab-label",children:"Formula list"})}},x={args:{hideFooter:!0,hideExpandButton:!0,description:"Footerless sheet shell; the host still owns the body interaction."}},f={args:{disableSubmitButton:!0,disableCancelButton:!0,disableExpandButton:!0,disableExpandButtonText:"Select a specification first"}},g={args:{customHeader:e.jsxs("div",{children:[e.jsx("strong",{children:"Formula workspace"}),e.jsx("p",{className:"pf-story-note",children:"Custom header slot"})]}),hasDefaultActions:!1,hideExpandButton:!0,stretchActionButtons:!0,actionButtons:e.jsxs("div",{className:"pf-story-side-sheet-header",children:[e.jsx("span",{className:"pf-story-side-sheet-header-label",children:"Draft changes"}),e.jsx(B,{type:"submit",form:"form_side-sheet-example",children:"Save custom action"})]})}},y={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog")),n=a.getByRole("textbox",{name:"Formula name"});await s.clear(n),await s.type(n,"Barley drink"),await s.click(a.getByRole("button",{name:"Save details"})),await j(()=>v(i.getByRole("status")).toHaveTextContent("Saved Barley drink."))}},b={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog"));await s.click(a.getAllByRole("button",{name:"Show specifications"})[0]),await v(a.getByRole("heading",{name:"Related specifications"})).toBeVisible(),await s.click(a.getByRole("button",{name:"Close expanded panel"})),await v(a.queryByRole("heading",{name:"Related specifications"})).toBeNull(),await s.click(a.getAllByRole("button",{name:"Close"})[0])}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
