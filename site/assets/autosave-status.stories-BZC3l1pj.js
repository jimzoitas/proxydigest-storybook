import{j as a}from"./iframe-DmT36txJ.js";/* empty css                      */import{u as d,q as l}from"./store-CM0GnQUm.js";import{B as v}from"./button-DX7rnRt7.js";import{A as c}from"./autosave-status-7G7TiQHY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CVls2hUR.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CamAgTWj.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-zcST2vKH.js";import"./createLucideIcon-DA1k4Mg_.js";import"./scale-Dvnw0nyv.js";import"./flask-conical-BFF-wkEj.js";import"./square-pen-BMKzq9Cq.js";import"./index-BrKCLzau.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CxzD90YJ.js";import"./useRender-DWoQ0tpy.js";import"./useRenderElement-BGiW4-44.js";import"./Indicator-UOr1NP2O.js";import"./cn-a2cGjBH1.js";import"./Button-BDPN9hXo.js";import"./useButton-OYxZZYKg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-RiBd7hxc.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-CYTMbzg5.js";import"./ReactStore-CPCBxJd-.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CGY_89vY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9xXMgxR.js";import"./with-selector-1yfeg8BW.js";import"./FloatingRootStore-CMivMYh8.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./useAnimationFrame-DOulkLTq.js";import"./useOnMount-DBiDATVR.js";import"./useTimeout-CXWTuvPf.js";import"./useTransitionStatus-Iuyue52Q.js";import"./store-Do1g5fNY.js";import"./useValueAsRef-Bok1gy6o.js";import"./useBaseUiId-324eSIC4.js";import"./safePolygon-fVj44IuO.js";import"./useFocus-Doa_EjkO.js";import"./usePopupHandleStore-zxS4B6pg.js";import"./FloatingPortalLite-Cr1TxAOE.js";import"./usePositioner-DkU-izN-.js";import"./DirectionContext-afgOTGW3.js";import"./ProxyLoader-DGW6WZ6J.js";import"./numeric-defaults-DSEJjs7i.js";import"./useTranslation-COK5jVkW.js";import"./circle-check-DPhbjJts.js";import"./circle-alert-BZeJD1Hp.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
